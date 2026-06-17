(function () {
  'use strict';

  var ANIMATION_CONFIG = { SMOOTH_TAU: 0.25, MIN_COPIES: 2, COPY_HEADROOM: 2 };

  function LogoLoop(container, options) {
    this.container = container;
    this.options = Object.assign(
      {
        speed: 90,
        direction: 'left',
        gap: 28,
        itemHeight: 48,
        pauseOnHover: true,
        hoverSpeed: 15,
        scaleOnHover: true,
        fadeOut: true,
        fadeColor: '#050816',
        items: [],
        basePath: ''
      },
      options || {}
    );

    this.track = null;
    this.seqRef = null;
    this.seqWidth = 0;
    this.copyCount = ANIMATION_CONFIG.MIN_COPIES;
    this.isHovered = false;
    this.rafId = null;
    this.lastTimestamp = null;
    this.offset = 0;
    this.velocity = 0;
    this.resizeObserver = null;

    this.onMouseEnter = this.onMouseEnter.bind(this);
    this.onMouseLeave = this.onMouseLeave.bind(this);
    this.updateDimensions = this.updateDimensions.bind(this);
    this.animate = this.animate.bind(this);
  }

  LogoLoop.prototype.getTargetVelocity = function () {
    var speed = this.options.speed;
    var direction = this.options.direction;
    var magnitude = Math.abs(speed);
    var directionMultiplier = direction === 'left' ? 1 : -1;
    var speedMultiplier = speed < 0 ? -1 : 1;
    return magnitude * directionMultiplier * speedMultiplier;
  };

  LogoLoop.prototype.getEffectiveHoverSpeed = function () {
    if (this.options.hoverSpeed !== undefined) return this.options.hoverSpeed;
    if (this.options.pauseOnHover === true) return 0;
    return undefined;
  };

  LogoLoop.prototype.buildItem = function (item) {
    var link = document.createElement('a');
    link.className = 'logoloop__link loop-item';
    link.href = resolveHref(this.options.basePath, item.href);
    link.setAttribute('aria-label', item.name);

    var node = document.createElement('span');
    node.className = 'logoloop__node loop-item__inner';

    var icon = document.createElement('span');
    icon.className = 'loop-item__icon';
    icon.textContent = item.icon;

    var label = document.createElement('span');
    label.className = 'loop-item__label';
    label.textContent = item.name;

    node.appendChild(icon);
    node.appendChild(label);
    link.appendChild(node);

    return link;
  };

  LogoLoop.prototype.buildSequence = function (copyIndex) {
    var list = document.createElement('ul');
    list.className = 'logoloop__list';
    list.setAttribute('role', 'list');
    if (copyIndex === 0) {
      list.setAttribute('aria-hidden', 'false');
      this.seqRef = list;
    } else {
      list.setAttribute('aria-hidden', 'true');
    }

    var self = this;
    this.options.items.forEach(function (item, itemIndex) {
      var li = document.createElement('li');
      li.className = 'logoloop__item';
      li.setAttribute('role', 'listitem');
      li.appendChild(self.buildItem(item));
      list.appendChild(li);
    });

    return list;
  };

  LogoLoop.prototype.render = function () {
    this.container.innerHTML = '';
    this.container.classList.add('logoloop', 'logoloop--horizontal');
    if (this.options.fadeOut) this.container.classList.add('logoloop--fade');
    if (this.options.scaleOnHover) this.container.classList.add('logoloop--scale-hover');

    this.container.style.setProperty('--logoloop-gap', this.options.gap + 'px');
    this.container.style.setProperty('--logoloop-logoHeight', this.options.itemHeight + 'px');
    this.container.style.setProperty('--logoloop-fadeColor', this.options.fadeColor);

    this.track = document.createElement('div');
    this.track.className = 'logoloop__track';

    for (var i = 0; i < this.copyCount; i++) {
      this.track.appendChild(this.buildSequence(i));
    }

    this.container.appendChild(this.track);

    var hoverSpeed = this.getEffectiveHoverSpeed();
    if (hoverSpeed !== undefined) {
      this.container.addEventListener('mouseenter', this.onMouseEnter);
      this.container.addEventListener('mouseleave', this.onMouseLeave);
    }
  };

  LogoLoop.prototype.ensureCopyCount = function (needed) {
    if (!this.track || !this.seqRef) return;

    var lists = this.track.querySelectorAll('.logoloop__list');
    var current = lists.length;

    if (needed > current) {
      for (var i = current; i < needed; i++) {
        this.track.appendChild(this.buildSequence(i));
      }
    }

    this.copyCount = needed;
  };

  LogoLoop.prototype.updateDimensions = function () {
    if (!this.seqRef) return;

    var containerWidth = this.container.clientWidth;
    var sequenceWidth = Math.ceil(this.seqRef.getBoundingClientRect().width);

    if (sequenceWidth > 0) {
      this.seqWidth = sequenceWidth;
      var copiesNeeded =
        Math.ceil(containerWidth / sequenceWidth) + ANIMATION_CONFIG.COPY_HEADROOM;
      this.ensureCopyCount(Math.max(ANIMATION_CONFIG.MIN_COPIES, copiesNeeded));

      this.offset = ((this.offset % this.seqWidth) + this.seqWidth) % this.seqWidth;
      this.track.style.transform = 'translate3d(' + -this.offset + 'px, 0, 0)';
    }
  };

  LogoLoop.prototype.onMouseEnter = function () {
    this.isHovered = true;
  };

  LogoLoop.prototype.onMouseLeave = function () {
    this.isHovered = false;
  };

  LogoLoop.prototype.animate = function (timestamp) {
    if (this.lastTimestamp === null) {
      this.lastTimestamp = timestamp;
    }

    var deltaTime = Math.max(0, timestamp - this.lastTimestamp) / 1000;
    this.lastTimestamp = timestamp;

    var targetVelocity = this.getTargetVelocity();
    var hoverSpeed = this.getEffectiveHoverSpeed();
    var target =
      this.isHovered && hoverSpeed !== undefined ? hoverSpeed : targetVelocity;

    var easingFactor = 1 - Math.exp(-deltaTime / ANIMATION_CONFIG.SMOOTH_TAU);
    this.velocity += (target - this.velocity) * easingFactor;

    if (this.seqWidth > 0) {
      var nextOffset = this.offset + this.velocity * deltaTime;
      this.offset = ((nextOffset % this.seqWidth) + this.seqWidth) % this.seqWidth;
      this.track.style.transform = 'translate3d(' + -this.offset + 'px, 0, 0)';
    }

    this.rafId = requestAnimationFrame(this.animate);
  };

  LogoLoop.prototype.start = function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.render();
      return;
    }

    this.render();

    var self = this;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        self.updateDimensions();
      });
    });

    if (window.ResizeObserver) {
      this.resizeObserver = new ResizeObserver(this.updateDimensions);
      this.resizeObserver.observe(this.container);
      if (this.seqRef) this.resizeObserver.observe(this.seqRef);
    } else {
      window.addEventListener('resize', this.updateDimensions);
    }

    this.rafId = requestAnimationFrame(this.animate);
  };

  LogoLoop.prototype.destroy = function () {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
    this.container.removeEventListener('mouseenter', this.onMouseEnter);
    this.container.removeEventListener('mouseleave', this.onMouseLeave);
  };

  window.LogoLoop = LogoLoop;

  window.initLogoLoops = function (config) {
    var basePath = config.basePath || '';
    var items = config.items || TOOLS_DATA;
    var row1 = document.getElementById('logoLoopRow1');
    var row2 = document.getElementById('logoLoopRow2');

    if (row1) {
      new LogoLoop(row1, {
        items: items,
        basePath: basePath,
        direction: 'left',
        speed: 85,
        gap: 24,
        itemHeight: 48,
        pauseOnHover: true,
        hoverSpeed: 12,
        scaleOnHover: true,
        fadeOut: true,
        fadeColor: '#050816'
      }).start();
    }

    if (row2) {
      new LogoLoop(row2, {
        items: items,
        basePath: basePath,
        direction: 'right',
        speed: 75,
        gap: 24,
        itemHeight: 48,
        pauseOnHover: true,
        hoverSpeed: 10,
        scaleOnHover: true,
        fadeOut: true,
        fadeColor: '#050816'
      }).start();
    }
  };
})();

(function () {
    'use strict';

    var required = {
        stkTick: window.stkTick,
        qr: window.qr,
        render: window.render,
        apply: window.apply,
        onboardingStart: window.onboardingStart
    };

    var missing = Object.keys(required).filter(function (name) {
        return typeof required[name] !== 'function';
    });

    if (missing.length) {
        throw new Error('Youth initialization failed. Missing required function(s): ' + missing.join(', '));
    }

    required.stkTick();
    required.qr();
    required.render();
    required.apply();
    required.onboardingStart();
})();

'use strict';

var React = require('react');

function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _arrayWithHoles(r) {
  if (Array.isArray(r)) return r;
}
function _classCallCheck(a, n) {
  if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey(o.key), o);
  }
}
function _createClass(e, r, t) {
  return r && _defineProperties(e.prototype, r), Object.defineProperty(e, "prototype", {
    writable: false
  }), e;
}
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e,
      n,
      i,
      u,
      a = [],
      f = true,
      o = false;
    try {
      if (i = (t = t.call(r)).next, 0 === l) ; else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
    } catch (r) {
      o = true, n = r;
    } finally {
      try {
        if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
      } finally {
        if (o) throw n;
      }
    }
    return a;
  }
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function (r) {
      _defineProperty(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function _slicedToArray(r, e) {
  return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _toPrimitive(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
  }
}

var ThemeEngine = /*#__PURE__*/function () {
  function ThemeEngine(_ref) {
    var themes = _ref.themes,
      _ref$default = _ref["default"],
      defaultTheme = _ref$default === void 0 ? "light" : _ref$default,
      _ref$key = _ref.key,
      key = _ref$key === void 0 ? "theme" : _ref$key;
    _classCallCheck(this, ThemeEngine);
    this.themes = themes;
    this.key = key;
    var saved = localStorage.getItem(key);
    this.current = saved && themes[saved] ? saved : defaultTheme;
    this.apply(this.current);
  }
  return _createClass(ThemeEngine, [{
    key: "apply",
    value: function apply(name) {
      var theme = this.themes[name];
      if (!theme) return;
      Object.entries(theme).forEach(function (_ref2) {
        var _ref3 = _slicedToArray(_ref2, 2),
          key = _ref3[0],
          value = _ref3[1];
        document.documentElement.style.setProperty(key, value);
      });
      this.current = name;
      localStorage.setItem(this.key, name);
    }
  }, {
    key: "toggle",
    value: function toggle() {
      var keys = Object.keys(this.themes);
      var next = keys[(keys.indexOf(this.current) + 1) % keys.length];
      this.apply(next);
      return this.current;
    }
  }, {
    key: "currentTheme",
    get: function get() {
      return this.current;
    }
  }]);
}();

var sharedEngine = null;
function useTheme(config) {
  var _useState = React.useState("light"),
    _useState2 = _slicedToArray(_useState, 2),
    theme = _useState2[0],
    setTheme = _useState2[1];
  React.useEffect(function () {
    if (!sharedEngine) sharedEngine = new ThemeEngine(config);
    setTheme(sharedEngine.currentTheme);
  }, [config]);
  var toggle = function toggle() {
    var next = sharedEngine.toggle();
    setTheme(next);
  };
  return {
    theme: theme,
    toggle: toggle
  };
}

function ThemeToggleButton(_ref) {
  var _ref$icons = _ref.icons,
    icons = _ref$icons === void 0 ? {
      light: "🌞",
      dark: "🌙"
    } : _ref$icons,
    _ref$labels = _ref.labels,
    labels = _ref$labels === void 0 ? {
      light: "Light Mode",
      dark: "Dark Mode"
    } : _ref$labels,
    _ref$transition = _ref.transition,
    transition = _ref$transition === void 0 ? true : _ref$transition,
    config = _ref.config;
  var _useTheme = useTheme(config),
    theme = _useTheme.theme,
    toggle = _useTheme.toggle;
  var isLight = theme === "light";
  var style = transition ? {
    transition: "all 0.3s ease",
    cursor: "pointer"
  } : {
    cursor: "pointer"
  };
  return /*#__PURE__*/React.createElement("button", {
    "aria-label": "Switch to ".concat(isLight ? "dark" : "light", " mode"),
    onClick: toggle,
    style: _objectSpread2(_objectSpread2({}, style), {}, {
      background: "var(--bg)",
      color: "var(--text)",
      border: "1px solid var(--text)",
      borderRadius: "8px",
      padding: "0.5rem 1rem"
    })
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      marginRight: "0.5rem"
    }
  }, isLight ? icons.light : icons.dark), isLight ? labels.light : labels.dark);
}

var index = /*#__PURE__*/Object.freeze({
  __proto__: null,
  ThemeToggleButton: ThemeToggleButton,
  useTheme: useTheme
});

exports.ThemeEngine = ThemeEngine;
exports.react = index;
//# sourceMappingURL=index.js.map

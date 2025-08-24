
            "@graph" [{
                "@type": ["LocalBusiness", "Organization"],
                "@id": "https://brand825.com/#organization",
                "name": "Brand825",
                "url": "https://brand825.com",
                "logo": {
                    "@type": "ImageObject",
                    "@id": "https://brand825.com/#logo",
                    "url": "https://brand825.com/wp-content/uploads/2020/12/Brand825SquareLogo.jpg",
                    "contentUrl": "https://brand825.com/wp-content/uploads/2020/12/Brand825SquareLogo.jpg",
                    "caption": "Brand825",
                    "inLanguage": "en-US",
                    "width": "515",
                    "height": "515"
                },
                "openingHours": ["Monday,Tuesday,Wednesday,Thursday,Friday,Saturday,Sunday 09:00-17:00"],
                "image": {
                    "@id": "https://brand825.com/#logo"
                }
            }, {
                "@type": "WebSite",
                "@id": "https://brand825.com/#website",
                "url": "https://brand825.com",
                "name": "Brand825",
                "publisher": {
                    "@id": "https://brand825.com/#organization"
                },
                "inLanguage": "en-US",
                "potentialAction": {
                    "@type": "SearchAction",
                    "target": "https://brand825.com/?s={search_term_string}",
                    "query-input": "required name=search_term_string"
                }
            }, {
                "@type": "ImageObject",
                "@id": "https://brand825.com/wp-content/uploads/2020/12/group1.png",
                "url": "https://brand825.com/wp-content/uploads/2020/12/group1.png",
                "width": "840",
                "height": "629",
                "inLanguage": "en-US"
            }, {
                "@type": "WebPage",
                "@id": "https://brand825.com/#webpage",
                "url": "https://brand825.com/",
                "name": "Marketing and Creative Agency | Brand825",
                "datePublished": "2016-01-27T09:39:37-06:00",
                "dateModified": "2025-04-17T09:53:55-05:00",
                "about": {
                    "@id": "https://brand825.com/#organization"
                },
                "isPartOf": {
                    "@id": "https://brand825.com/#website"
                },
                "primaryImageOfPage": {
                    "@id": "https://brand825.com/wp-content/uploads/2020/12/group1.png"
                },
                "inLanguage": "en-US"
            }, {
                "@type": "Person",
                "@id": "https://brand825.com/author/brand825/",
                "name": "brand825",
                "url": "https://brand825.com/author/brand825/",
                "image": {
                    "@type": "ImageObject",
                    "@id": "https://secure.gravatar.com/avatar/fe3865a51003305e4bd29f924934d9a2d237dca0da2d547a0df6f82de88e0414?s=96&amp;d=mm&amp;r=g",
                    "url": "https://secure.gravatar.com/avatar/fe3865a51003305e4bd29f924934d9a2d237dca0da2d547a0df6f82de88e0414?s=96&amp;d=mm&amp;r=g",
                    "caption": "brand825",
                    "inLanguage": "en-US"
                },
                "sameAs": ["http://brand825.wpengine.com"],
                "worksFor": {
                    "@id": "https://brand825.com/#organization"
                }
            }, {
                "headline": "Marketing and Creative Agency | Brand825",
                "description": "Brand825 is a full-service marketing and creative agency in Nashville, TN. We are passionate about building engaging and inspiring brands that get results.",
                "datePublished": "2016-01-27T09:39:37-06:00",
                "dateModified": "2025-04-17T09:53:55-05:00",
                "image": {
                    "@id": "https://brand825.com/wp-content/uploads/2020/12/group1.png"
                },
                "author": {
                    "@id": "https://brand825.com/author/brand825/",
                    "name": "brand825"
                },
                "@type": "Article",
                "name": "Marketing and Creative Agency | Brand825",
                "@id": "https://brand825.com/#schema-10672",
                "isPartOf": {
                    "@id": "https://brand825.com/#webpage"
                },
                "publisher": {
                    "@id": "https://brand825.com/#organization"
                },
                "inLanguage": "en-US",
                "mainEntityOfPage": {
                    "@id": "https://brand825.com/#webpage"
                }
            }]
   
/* <![CDATA[ */
        window._wpemojiSettings = {
            "baseUrl": "https:\/\/s.w.org\/images\/core\/emoji\/16.0.1\/72x72\/",
            "ext": ".png",
            "svgUrl": "https:\/\/s.w.org\/images\/core\/emoji\/16.0.1\/svg\/",
            "svgExt": ".svg",
            "source": {
                "concatemoji": "https:\/\/brand825.com\/wp-includes\/js\/wp-emoji-release.min.js?ver=6.8.2"
            }
        };
        /*! This file is auto-generated */
        ! function(s, n) {
            var o, i, e;

            function c(e) {
                try {
                    var t = {
                        supportTests: e,
                        timestamp: (new Date).valueOf()
                    };
                    sessionStorage.setItem(o, JSON.stringify(t))
                } catch (e) {}
            }

            function p(e, t, n) {
                e.clearRect(0, 0, e.canvas.width, e.canvas.height), e.fillText(t, 0, 0);
                var t = new Uint32Array(e.getImageData(0, 0, e.canvas.width, e.canvas.height).data),
                    a = (e.clearRect(0, 0, e.canvas.width, e.canvas.height), e.fillText(n, 0, 0), new Uint32Array(e.getImageData(0, 0, e.canvas.width, e.canvas.height).data));
                return t.every(function(e, t) {
                    return e === a[t]
                })
            }

            function u(e, t) {
                e.clearRect(0, 0, e.canvas.width, e.canvas.height), e.fillText(t, 0, 0);
                for (var n = e.getImageData(16, 16, 1, 1), a = 0; a < n.data.length; a++)
                    if (0 !== n.data[a]) return !1;
                return !0
            }

            function f(e, t, n, a) {
                switch (t) {
                    case "flag":
                        return n(e, "\ud83c\udff3\ufe0f\u200d\u26a7\ufe0f", "\ud83c\udff3\ufe0f\u200b\u26a7\ufe0f") ? !1 : !n(e, "\ud83c\udde8\ud83c\uddf6", "\ud83c\udde8\u200b\ud83c\uddf6") && !n(e, "\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc65\udb40\udc6e\udb40\udc67\udb40\udc7f", "\ud83c\udff4\u200b\udb40\udc67\u200b\udb40\udc62\u200b\udb40\udc65\u200b\udb40\udc6e\u200b\udb40\udc67\u200b\udb40\udc7f");
                    case "emoji":
                        return !a(e, "\ud83e\udedf")
                }
                return !1
            }

            function g(e, t, n, a) {
                var r = "undefined" != typeof WorkerGlobalScope && self instanceof WorkerGlobalScope ? new OffscreenCanvas(300, 150) : s.createElement("canvas"),
                    o = r.getContext("2d", {
                        willReadFrequently: !0
                    }),
                    i = (o.textBaseline = "top", o.font = "600 32px Arial", {});
                return e.forEach(function(e) {
                    i[e] = t(o, e, n, a)
                }), i
            }

            function t(e) {
                var t = s.createElement("script");
                t.src = e, t.defer = !0, s.head.appendChild(t)
            }
            "undefined" != typeof Promise && (o = "wpEmojiSettingsSupports", i = ["flag", "emoji"], n.supports = {
                everything: !0,
                everythingExceptFlag: !0
            }, e = new Promise(function(e) {
                s.addEventListener("DOMContentLoaded", e, {
                    once: !0
                })
            }), new Promise(function(t) {
                var n = function() {
                    try {
                        var e = JSON.parse(sessionStorage.getItem(o));
                        if ("object" == typeof e && "number" == typeof e.timestamp && (new Date).valueOf() < e.timestamp + 604800 && "object" == typeof e.supportTests) return e.supportTests
                    } catch (e) {}
                    return null
                }();
                if (!n) {
                    if ("undefined" != typeof Worker && "undefined" != typeof OffscreenCanvas && "undefined" != typeof URL && URL.createObjectURL && "undefined" != typeof Blob) try {
                        var e = "postMessage(" + g.toString() + "(" + [JSON.stringify(i), f.toString(), p.toString(), u.toString()].join(",") + "));",
                            a = new Blob([e], {
                                type: "text/javascript"
                            }),
                            r = new Worker(URL.createObjectURL(a), {
                                name: "wpTestEmojiSupports"
                            });
                        return void(r.onmessage = function(e) {
                            c(n = e.data), r.terminate(), t(n)
                        })
                    } catch (e) {}
                    c(n = g(i, f, p, u))
                }
                t(n)
            }).then(function(e) {
                for (var t in e) n.supports[t] = e[t], n.supports.everything = n.supports.everything && n.supports[t], "flag" !== t && (n.supports.everythingExceptFlag = n.supports.everythingExceptFlag && n.supports[t]);
                n.supports.everythingExceptFlag = n.supports.everythingExceptFlag && !n.supports.flag, n.DOMReady = !1, n.readyCallback = function() {
                    n.DOMReady = !0
                }
            }).then(function() {
                return e
            }).then(function() {
                var e;
                n.supports.everything || (n.readyCallback(), (e = n.source || {}).concatemoji ? t(e.concatemoji) : e.wpemoji && e.twemoji && (t(e.twemoji), t(e.wpemoji)))
            }))
        }((window, document), window._wpemojiSettings);
        /* ]]> */

/* <![CDATA[ */
        var sibErrMsg = {
            "invalidMail": "Please fill out valid email address",
            "requiredField": "Please fill out required fields",
            "invalidDateFormat": "Please fill out valid date format",
            "invalidSMSFormat": "Please fill out valid phone number"
        };
        var ajax_sib_front_object = {
            "ajax_url": "https:\/\/brand825.com\/wp-admin\/admin-ajax.php",
            "ajax_nonce": "1a5ab37104",
            "flag_url": "https:\/\/brand825.com\/wp-content\/plugins\/mailin\/img\/flags\/"
        };
        /* ]]> */

var _hsq = _hsq || [];
        _hsq.push(["setContentType", "standard-page"]);

var doc = document.documentElement;
        doc.setAttribute('data-useragent', navigator.userAgent);

window.dataLayer = window.dataLayer || [];

        function gtag() {
            dataLayer.push(arguments);
        }
        gtag('js', new Date());

        //gtag('config', 'UA-78470476-1');
        gtag('config', 'AW-524746150');

function initApollo() {
            var n = Math.random().toString(36).substring(7),
                o = document.createElement("script");
            o.src = "https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache=" + n, o.async = !0, o.defer = !0, o.onload = function() {
                window.trackingFunctions.onLoad({
                    appId: "6760747073f8be02cea8cd03"
                })
            }, document.head.appendChild(o)
        }
        initApollo();

window.off_canvas_1723 = {
                "type": "popup",
                "width": "100%",
                "width_medium": "",
                "width_small": "",
                "height": "full",
                "custom_height": "",
                "custom_height_medium": "",
                "custom_height_small": "",
                "horizontal_position": "center",
                "horizontal_position_medium": "center",
                "horizontal_position_small": "center",
                "vertical_position": "flex-end",
                "vertical_position_medium": "center",
                "vertical_position_small": "center",
                "content_layout": "column",
                "align_content": "center",
                "valign_content": "flex-start",
                "content_wrap": "wrap",
                "enter_animation": "",
                "enter_animation_direction": "static",
                "enter_animation_speed": 0.5,
                "enter_animation_timing": "ease",
                "exit_animation": "",
                "exit_animation_direction": "static",
                "exit_animation_speed": 0.5,
                "exit_animation_timing": "ease",
                "off_canvas_state": "closed",
                "sb_height": "",
                "position": "left",
                "transition": "overlap",
                "css_class": "",
                "css_id": "",
                "sb_enter_animation": "slideShort",
                "sb_enter_animation_speed": 0.5,
                "sb_enter_animation_timing": "ease",
                "sb_exit_animation": "slideShort",
                "sb_exit_animation_speed": 0.5,
                "sb_exit_animation_timing": "ease",
                "background_color": "#20232c",
                "background_image": "",
                "background_position": "left top",
                "background_repeat": "repeat",
                "background_size": "auto",
                "background_custom_size": {
                    "width": "",
                    "height": ""
                },
                "background_blend_mode": "none",
                "oc_scrollbar": "default",
                "oc_scrollbar_background": "#f2f3f5",
                "oc_scrollbar_handle_color": "#65bc7b",
                "margin": {
                    "top": "",
                    "right": "",
                    "bottom": "",
                    "left": ""
                },
                "padding": {
                    "top": "",
                    "right": "",
                    "bottom": "",
                    "left": ""
                },
                "box_shadow": "no",
                "box_shadow_position": {
                    "vertical": "",
                    "horizontal": ""
                },
                "box_shadow_blur": "0",
                "box_shadow_spread": "0",
                "box_shadow_color": "",
                "border_radius": {
                    "top_left": "",
                    "top_right": "",
                    "bottom_right": "",
                    "bottom_left": ""
                },
                "border_width": {
                    "top": "",
                    "right": "",
                    "bottom": "",
                    "left": ""
                },
                "border_color": "",
                "overlay": "yes",
                "overlay_z_index": "",
                "overlay_page_scrollbar": "yes",
                "overlay_background_color": "rgba(0,0,0,0.8)",
                "overlay_background_image": "",
                "overlay_background_position": "left top",
                "overlay_background_repeat": "repeat",
                "overlay_background_size": "auto",
                "overlay_background_custom_size": {
                    "width": "",
                    "height": ""
                },
                "overlay_background_blend_mode": "none",
                "overlay_close_on_click": "yes",
                "close_on_anchor_click": "no",
                "close_on_esc": "yes",
                "auto_close_after_time": "",
                "close_button": "yes",
                "close_button_position": "right",
                "show_close_button_after_time": "",
                "close_button_margin": {
                    "top": "",
                    "right": "",
                    "bottom": "",
                    "left": ""
                },
                "close_button_color": "var(--awb-color1)",
                "close_button_color_hover": "",
                "close_icon_size": "16",
                "close_button_custom_icon": "fa-times fas",
                "on_page_load": "no",
                "time_on_page": "no",
                "time_on_page_duration": "",
                "on_scroll": "no",
                "scroll_direction": "up",
                "scroll_to": "position",
                "scroll_position": "",
                "scroll_element": "",
                "on_click": "yes",
                "on_click_element": ".test-search-go",
                "exit_intent": "no",
                "after_inactivity": "no",
                "inactivity_duration": "",
                "on_add_to_cart": "no",
                "publish_date_after": "",
                "publish_date_until": "",
                "frequency": "forever",
                "frequency_xtimes": "",
                "frequency_xdays": "",
                "after_x_page_views": "no",
                "number_of_page_views": "",
                "after_x_sessions": "no",
                "number_of_sessions": "",
                "when_arriving_from": "",
                "users": "all",
                "users_roles": "",
                "device": "",
                "status_css_animations": "desktop",
                "conditions_enabled": "yes",
                "preview_post": "0",
                "preview_avada_portfolio": "0",
                "preview_avada_faq": "0",
                "preview_archives": "post",
                "layout_conditions": "{\"singular_page\":{\"label\":\"All Pages\",\"type\":\"singular\",\"mode\":\"include\",\"singular\":\"singular_page\"}}",
                "has_js_rules": false
            };

var fusionNavIsCollapsed = function(e) {
                    var t, n;
                    window.innerWidth <= e.getAttribute("data-breakpoint") ? (e.classList.add("collapse-enabled"), e.classList.remove("awb-menu_desktop"), e.classList.contains("expanded") || window.dispatchEvent(new CustomEvent("fusion-mobile-menu-collapsed", {
                        detail: {
                            nav: e
                        }
                    })), (n = e.querySelectorAll(".menu-item-has-children.expanded")).length && n.forEach((function(e) {
                        e.querySelector(".awb-menu__open-nav-submenu_mobile").setAttribute("aria-expanded", "false")
                    }))) : (null !== e.querySelector(".menu-item-has-children.expanded .awb-menu__open-nav-submenu_click") && e.querySelector(".menu-item-has-children.expanded .awb-menu__open-nav-submenu_click").click(), e.classList.remove("collapse-enabled"), e.classList.add("awb-menu_desktop"), null !== e.querySelector(".awb-menu__main-ul") && e.querySelector(".awb-menu__main-ul").removeAttribute("style")), e.classList.add("no-wrapper-transition"), clearTimeout(t), t = setTimeout(() => {
                        e.classList.remove("no-wrapper-transition")
                    }, 400), e.classList.remove("loading")
                },
                fusionRunNavIsCollapsed = function() {
                    var e, t = document.querySelectorAll(".awb-menu");
                    for (e = 0; e < t.length; e++) fusionNavIsCollapsed(t[e])
                };

            function avadaGetScrollBarWidth() {
                var e, t, n, l = document.createElement("p");
                return l.style.width = "100%", l.style.height = "200px", (e = document.createElement("div")).style.position = "absolute", e.style.top = "0px", e.style.left = "0px", e.style.visibility = "hidden", e.style.width = "200px", e.style.height = "150px", e.style.overflow = "hidden", e.appendChild(l), document.body.appendChild(e), t = l.offsetWidth, e.style.overflow = "scroll", t == (n = l.offsetWidth) && (n = e.clientWidth), document.body.removeChild(e), jQuery("html").hasClass("awb-scroll") && 10 < t - n ? 10 : t - n
            }
            fusionRunNavIsCollapsed(), window.addEventListener("fusion-resize-horizontal", fusionRunNavIsCollapsed);


import { useEffect, useRef } from "react";

const SHOPIFY_DOMAIN = "ignca0-wb.myshopify.com";
const STOREFRONT_TOKEN = "1e498220940cef091a228d39678f608c";
const PRODUCT_ID = "10880279314770";
const SCRIPT_URL =
  "https://sdks.shopifycdn.com/buy-button/latest/buy-button-storefront.min.js";

const loadShopifyScript = () =>
  new Promise((resolve, reject) => {
    if (window.ShopifyBuy && window.ShopifyBuy.UI) {
      resolve();
      return;
    }
    const existing = document.querySelector(`script[src="${SCRIPT_URL}"]`);
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", reject);
      return;
    }
    const script = document.createElement("script");
    script.async = true;
    script.src = SCRIPT_URL;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });

/**
 * ShopifyBuyButton
 * Renders a Shopify Buy Button into a target node.
 *
 * variant:
 *  - "button"     → Just the "Add to cart" button (compact, used in hero / sticky / CTA)
 *  - "full"       → Full product card with carousel + description
 */
const ShopifyBuyButton = ({ variant = "button", testId = "shopify-buy-btn" }) => {
  const nodeRef = useRef(null);
  const initialized = useRef(false);

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      try {
        await loadShopifyScript();
        if (!mounted || !nodeRef.current || initialized.current) return;

        const client = window.ShopifyBuy.buildClient({
          domain: SHOPIFY_DOMAIN,
          storefrontAccessToken: STOREFRONT_TOKEN,
        });

        const ui = await window.ShopifyBuy.UI.onReady(client);

        const buttonOnlyOptions = {
          product: {
            iframe: true,
            contents: {
              img: false,
              title: false,
              price: false,
              description: false,
              options: false,
              quantity: false,
              quantityIncrement: false,
              quantityDecrement: false,
              quantityInput: false,
              button: true,
              buttonWithQuantity: false,
            },
            text: { button: "Add to Cart" },
            styles: {
              product: { "text-align": "left" },
              button: {
                "background-color": "#4CAF50",
                "font-family": "Outfit, sans-serif",
                "font-weight": "500",
                "font-size": "15px",
                "padding-top": "16px",
                "padding-bottom": "16px",
                "padding-left": "32px",
                "padding-right": "32px",
                "border-radius": "999px",
                "letter-spacing": "0.05em",
                ":hover": { "background-color": "#3D8C40" },
                ":focus": { "background-color": "#3D8C40" },
              },
            },
          },
          cart: {
            text: { total: "Subtotal", button: "Checkout" },
            styles: {
              button: {
                "background-color": "#4CAF50",
                "font-family": "Outfit, sans-serif",
                ":hover": { "background-color": "#3D8C40" },
              },
            },
          },
          toggle: {
            styles: {
              toggle: { "background-color": "#4CAF50" },
              count: { "font-family": "Outfit, sans-serif" },
            },
          },
        };

        // Mirrors the new Shopify snippet for product-component-1781797170635
        const fullOptions = {
          product: {
            iframe: true,
            contents: {
              img: false,
              imgWithCarousel: true,
              price: true,
              compareAt: false,
              unitPrice: false,
            },
            text: { button: "Add to cart" },
            styles: {
              product: {
                "@media (min-width: 601px)": {
                  "max-width": "100%",
                  "margin-left": "0",
                  "margin-bottom": "50px",
                },
              },
              title: {
                "font-family": "'Cormorant Garamond', serif",
                "font-size": "28px",
                "font-weight": "400",
                color: "#1A2B1D",
              },
              price: {
                "font-family": "Outfit, sans-serif",
                "font-size": "22px",
                color: "#1A2B1D",
              },
              compareAt: { display: "none", "font-size": "0px" },
              unitPrice: { "font-size": "15px" },
              button: {
                "background-color": "#4CAF50",
                "font-family": "Outfit, sans-serif",
                "font-weight": "500",
                "border-radius": "999px",
                "padding-top": "16px",
                "padding-bottom": "16px",
                ":hover": { "background-color": "#3D8C40" },
                ":focus": { "background-color": "#3D8C40" },
              },
            },
          },
          productSet: {
            styles: {
              products: {
                "@media (min-width: 601px)": { "margin-left": "-20px" },
              },
            },
          },
          modalProduct: {
            contents: {
              img: false,
              imgWithCarousel: true,
              button: false,
              buttonWithQuantity: true,
            },
            styles: {
              product: {
                "@media (min-width: 601px)": {
                  "max-width": "100%",
                  "margin-left": "0px",
                  "margin-bottom": "0px",
                },
              },
            },
            text: { button: "Add to cart" },
          },
          option: {},
          cart: {
            text: { total: "Subtotal", button: "Checkout" },
            styles: {
              button: {
                "background-color": "#4CAF50",
                ":hover": { "background-color": "#3D8C40" },
              },
            },
          },
          toggle: { styles: { toggle: { "background-color": "#4CAF50" } } },
        };

        ui.createComponent("product", {
          id: PRODUCT_ID,
          node: nodeRef.current,
          moneyFormat: "%24%7B%7Bamount%7D%7D",
          options: variant === "full" ? fullOptions : buttonOnlyOptions,
        });

        initialized.current = true;
      } catch (err) {
        console.error("Shopify Buy Button failed to load", err);
      }
    };

    init();
    return () => {
      mounted = false;
    };
  }, [variant]);

  return <div ref={nodeRef} data-testid={testId} className="shopify-buy-wrapper" />;
};

export default ShopifyBuyButton;

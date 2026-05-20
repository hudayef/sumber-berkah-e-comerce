# ERD Diagram (Sumber Berkah E-Commerce)

This is the Entity-Relationship Diagram for the Sumber Berkah database schema, generated as Mermaid diagram.

```mermaid
erDiagram
    PROFILES ||--o{ SELLERS : "1:1 extension"
    PROFILES ||--o{ CARTS : "has"
    PROFILES ||--o{ SHIPPING_ADDRESSES : "has"
    PROFILES ||--o{ ORDERS : "places"
    PROFILES ||--o{ REVIEWS : "writes"
    PROFILES ||--o{ WISHLISTS : "saves"
    PROFILES ||--o{ NOTIFICATIONS : "receives"
    
    SELLERS ||--o{ STORES : "owns"
    
    STORES ||--o{ PRODUCTS : "lists"
    STORES ||--o{ ORDERS : "receives"
    
    PRODUCT_CATEGORIES ||--o{ PRODUCTS : "categorizes"
    PRODUCT_CATEGORIES ||--o{ PRODUCT_CATEGORIES : "parent"
    
    PRODUCTS ||--o{ PRODUCT_VARIANTS : "has"
    PRODUCTS ||--o{ PRODUCT_IMAGES : "displays"
    PRODUCTS ||--o{ REVIEWS : "receives"
    PRODUCTS ||--o{ WISHLISTS : "bookmarked in"
    
    PRODUCT_VARIANTS ||--o{ INVENTORIES : "tracked in"
    PRODUCT_VARIANTS ||--o{ CART_ITEMS : "added as"
    PRODUCT_VARIANTS ||--o{ ORDER_ITEMS : "purchased as"
    
    CARTS ||--o{ CART_ITEMS : "contains"
    
    ORDERS ||--o{ ORDER_ITEMS : "includes"
    ORDERS ||--o{ PAYMENTS : "paid via"
    ORDERS ||--o{ REVIEWS : "linked to"
```

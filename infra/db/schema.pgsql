CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS citext;
CREATE EXTENSION IF NOT EXISTS pg_trgm;

/*Helper Function*/
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN 
   NEW.updated_at := now();
   RETURN NEW;
END;
$$ LANGUAGE plpgsql;

/* Users: customers, shoppers, drivers, admins*/
CREATE TABLE IF NOT EXISTS users (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email CITEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'customer'
        CHECK (role IN ('customer', 'shopper', 'driver', 'admin')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_users_updated ON users;
CREATE TRIGGER trg_users_updated
BEFORE UPDATE on users
FOR EACH ROW 
EXECUTE FUNCTION set_updated_at();

/*GET /stores- list all stores*/
CREATE TABLE IF NOT EXISTS stores(
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    owner_id INT REFERENCES owner_id) ON DELETE SET NULL,
    address_line1 TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    zip TEXT,
    delivery_radius_mi INT DEFAULT 5 CHECK (delivery_radius_mi >= 0),
    lat DOUBLE PRECISION,
    lng DOUBLE PRECISION,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_stores_updated ON stores;
CREATE TRIGGER trg_stores_updated
BEFORE update on stores
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

/*Products*/
CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    store_id INT NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL,
    tags JSONB NOT NULL DEFAULT '[]'::jsonb,
    dietary_flags JSONB NOT NULL DEFAULT '[]'::jsonb,
    image_url TEXT,    
    unit TEXT,
    size_label TEXT,
    base_price_cents  INT NOT NULL CHECK (base_price_cents >= 0),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
/*indexes for speed*/
CREATE INDEX IF NOT EXISTS idx_products_name_trgm ON products USING GIN (name gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_tags ON products USING GIN (tags);

/*auto-update trigger*/
DROP TRIGGER IF EXISTS trg_products_updated ON products;
CREATE TRIGGER trg_products_updated
BEFORE update on products
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

/*Statuses*/
CREATE TABLE IF NOT EXISTS order_statuses (
    id INT PRIMARY KEY,
    code TEXT UNIQUE NOT NULL,
    description TEXT NOT NULL
);

INSERT INTO order_statuses (id, code, description) VALUES
(10, 'order_pending', 'Order created /awaiting payment'),
(12, 'order_paid', 'Payment processed'),
(13, 'order_packed','items packed'),
(14, 'delivery_unassigned', 'Order is ready for pickup but no driver assigned yet'),
(15, 'delivery_assigned', 'Driver has been assigned and is on the way to the store'),
(16, 'delivery_picked_up', 'Driver has picked up the order from the store'),
(17, 'order_delivered', 'Order has been delivered to the customer'),
(18, 'order_cancelled', 'Order has been cancelled')  
ON CONFLICT (id) DO NOTHING;

/*Carts*/
DROP TRIGGER IF EXISTS trg_carts_updated ON carts;

CREATE TABLE IF NOT EXISTS carts (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS uq_active_cart_per_user ON carts(user_id) WHERE is_active;


CREATE TRIGGER trg_carts_updated
BEFORE update on carts
FOR EACH ROW EXECUTE FUNCTION set_updated_at(); 

/*Cart Items*/
DROP TRIGGER IF EXISTS trg_cart_items_updated ON cart_items;

CREATE TABLE IF NOT EXISTS cart_items (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    cart_id INT NOT NULL REFERENCES carts(id) ON DELETE CASCADE,
    product_id TEXT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,    
    quantity INT NOT NULL CHECK (quantity > 0),
    unit_price_cents INT NOT NULL CHECK (unit_price_cents >= 0), --price at time of adding to cart
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);  

ALTER TABLE cart_items
ADD CONSTRAINT uq_cart_items_cart_product UNIQUE (cart_id, product_id);

CREATE INDEX IF NOT EXISTS idx_cart_items_cart_id ON cart_items(cart_id);   
CREATE INDEX IF NOT EXISTS idx_cart_items_product_id ON cart_items(product_id);     


CREATE TRIGGER trg_cart_items_updated
BEFORE update on cart_items     
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

/*Orders*/
DROP TRIGGER IF EXISTS trg_orders_updated ON orders;

CREATE TABLE IF NOT EXISTS orders (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    cart_id INT UNIQUE NOT NULL REFERENCES carts(id) ON DELETE RESTRICT,
    user_id INT REFERENCES users(id) ON DELETE SET NULL,
    status_id INT NOT NULL REFERENCES order_statuses(id),
    total_cents INT NOT NULL CHECK (total_cents >= 0),
    tax_cents INT NOT NULL CHECK (tax_cents >= 0),
    placed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);  

CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status_id ON orders(status_id);   

CREATE TRIGGER trg_orders_updated
BEFORE update on orders
FOR EACH ROW EXECUTE FUNCTION set_updated_at();     

/*Deliveries*/
DROP TRIGGER IF EXISTS trg_deliveries_updated ON deliveries;

CREATE TABLE IF NOT EXISTS deliveries (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    order_id INT UNIQUE NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    driver_id INT REFERENCES users(id) ON DELETE SET NULL,
    status_id INT NOT NULL REFERENCES order_statuses(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_deliveries_driver_id ON deliveries(driver_id);
CREATE INDEX IF NOT EXISTS idx_deliveries_status_id ON deliveries(status_id); 


CREATE TRIGGER trg_deliveries_updated
BEFORE update on deliveries
FOR EACH ROW EXECUTE FUNCTION set_updated_at();











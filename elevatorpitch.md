TJ Dash
 My project is a Trader Joes Delivery Service app that allows customers to browse TJ's products online online, place delivery orders, and receive them at their doorstep. TJ's is known for it's one of a kind products, but it doesn't currently offer delivery...until now. This app will fill the void by providing a user friendly shopping experience, seamless checkout, and reliable delivery service.

 Concrete Core Features
  1. User Authentication for secure register and login for customer and shopper
  2. Product Catalog: Browse and search TJ's products with images, prices, and    descriptions
  3. Shopping Cart & Checkout: Add, update or delete items from cart, adjust quantities, and complete orders.
  4. Delivery Scheduling: Choose delivery time slots at checkout.
  5. Order Management: Customers can view order history and deliviery status. 
  6. Special Delivery Instructions (Required): Customer must provide instructions (e.g., hand to hand transfer, leave at door, text customer when delivered).
  7. Order Management: Customers can view order history, cancel orders, and check delivery status.
  
Stretch Goals:
    * Admin Panel: Store managers can update products, prices, and inventory.
    * Subscription Plans: Weekly recurring grocery delivery.
    * Loyalty Points System: Earn Points for every order, redeem for discounts.
    * Payment options: Customers can pay via Venmo, Zelle, Paypal, Stripe, Cash App, and Apple Pay.
    * Delivery Tracking: Real-time GPS tracking of driver.
    * Recommendations: Suggest related TJ's items based on past orders.
    * Driver Notes: Drivers can leave optional notes for future referemce (pets, gates, stairs)
    * Customer ratings: Customer can rate shopping and delivery (seperately)(1-5 stars)
    * Order Tracking: Customer can see where their order is (shopping, at checkout, en-route, delivered).
    * Proof of Delivery: Drivers must upload a picture when marking an order as delivered.


  
 Project Management System - GitHub
    *High Level tickets/Issues: 
        Authentication: Implement register/login API
        Product Catalog: Build Product Database schema
        Shopping Cart: Create cart frontend with add/remove functionality 
        Checkout & Delivery: Integrate delivery scheduling form

    *Ticket Assignment: All tickets will be assigned to me; Purpose of the board is to keep me organized. I will use milestones in GitHub Projects insead of tickets to group tasks by the high level issues mentioned above and stretch goals.

    *Workflow Setup (adding this for my reference-this may change as I set it up)
        1. Board Type: Kanban board inside GitHub projects
        2. Columns: To Do / In Progress / Tested (if applicable) / Done (or back to  to do)
        3. Epics: Major categories of work (Authentication, Product Catalog, Shopping Cart, Check Out & Delivery{may seperate checkout from delivery based on stretches}, Admin)
        4. Issues (ticket): Each task will be created as a GitHub Issue, then linked to the Project Board.
    

Technical Details:
  Detailed Database Schema

  CREATE EXTENSION IF NOT EXISTS citext;

  CREATE OR REPLACE FUNCTION set_updated_at()
  RETURN trigger AS $$
  BEGIN 
    New.updated_at := NOW()
    RETURN NEW;
  END; $$ LANGUAGE plpgsql

   Table = Users

   CREATE TABLE i
            * id (Primary Key),
            * name TEXT NOT NULL,
            * email UNIQUE NOT NULL,
            * password_hash TEXT NOT NULL,
            * address TEXT,
            * phone TEXT,
            * created_at TIMESTAM PTZ NOT NULL DEFAULT NOW(),
            * updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            * CONSTRAINT email_format_chk CHECK (position('@ in email) > 1)
     

    Table = Products
            * id (Primary Key)
            * name TEXT NOT NULL,
            * description TEXT,
            * price NUMERIC(10,2) NOT NULL CHECK (PRICE >=0),
            * category TEXT,
            * image_url TEXT, 
            * created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            * updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()

    Table = Carts
            * id (Primary Key)
            * user_id (Foreign Key- Users.id)
            * status_id (Foreign Key-cart_statuses.id) 
            * created_at (timestamp)
            * updated_at (timestamp)

(active, checked out {may change "checked_out" to something else to avoid confusion}, and canceled)

    Table(LOOKUP) = CART STATUSES
            * id (PRIMARY)
            * code TEXT UNIQUE NOT NULL 

            seed values 
            INSERT INTO cart_statuses (id, code) VALUES
                (1, 'active'),
                (2, 'completed'),
                (3, 'canceled')
            ON CONFLICT (id) DO NOTHING;

    Table = CartItems
            * id (Primary Key),
            * cart_id REFERNCES carts(id),
            * product_id REFERENCES products.id,
            * quantity INTERGER NOT NULL CHECK (quantity > 0),
            * unit_price NUMERIC (10,2) NOT NULL CHECK (UNIT_PRICE >= 0),
            * created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            * updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            * CONSTRAINT uq_cart_product UNIQUE (cart_id, product_id)

    Table = Orders
            * id (Primary Key)
            * user_id  REFERENCES (Foreign Key- Users(id)
            * cart_id (Foreign Key- Carts)
            * total_price 
            * delivery_time (timestamp)
            * delivery_instructions (NOT NULL)
            * status (pending, confirmed, en_route, delivered, canceled)
            * customer_rating (INT, nullable, 1-5)
            * created_at (timestamp)


    Table = Deliveries 
            * id (Primary Key)
            * order_id (Foreign Key- Order.id)
            * driver_name
            * status (assigned, en route, delivered)
            
            * created_at; updated_at (TIMESTAMP)

    Table(LOOKUP) = Order Statuses
            * id (Primary key)
            *code TEXT UNIQUE NOT NULL
            
                (1, 'pending'),
                (2, 'confirmed'),
                (3, 'en_route'),
                (4, 'delivered'),
                (5, 'canceled')
            ON CONFLICT (id) DO NOTHING;


           

    
    API Endpoints
        Authentication
            *POST/auth/register - registers new customer
            *POST/auth/login - Authenicate use

        Products
            *GET /products - List all products
            *GET /products/:id - Get product details
            *GET /products?search=query - Search products

        Cart
            *POST /cart/items- add/upsert item { productId, quantity }
            *GET /cart- active cart + computed totals
            *Patch /cart/items/:itemId - remove item

        
        Orders
            *POST /cart - Add item to cart
            *GET  /cart - View current cart
            *POST /orders - checkout active cart- create order- set cart status = 'checked_out'
            *GET  /orders - List all user's past orders
            *GET  /orders/:id - order details (includes delivery photo if delivered)
            *PATCH /order/:id- { "action" : "cancel" } (allowed for pending/confirmed)
            *Patch /orders/:id/rating- { "rating": 1-5 } (optional)
            

        Deliveries
            *GET /orders/:id/status - returns { status, stops_remaining, estimated_arrival_time } (ETA required)
            *PATCH /deliveries/:id - Update delivery status and ETA; (required)
            *PATCH /deliveries/:id/notes- driver's notes (optional)
            *PATCH /deliveries/:id/complete- finalize delivery; requires photo

Stories
    User: 
        Shopping Experience: As a customer, I can create an account and login into the app securely. Under the Shopping tab located in the header, I can browse and search products with images and prices by type of food (Dairy, Produce, Frozen Food, Pantry items, Household Items, Beverages, Wine, Beer, and Spirits). I can add/update/remove items from my cart or cancel my order before dispatch. 
    
        Delivery Experience: I must provide delivery instructions so the driver knows how to deliver. I can see whether my order is in shopping, at checkout, en-route, or delivered. I can see what the ETA is on delivery at all times and how many stops there are before my delivery. I can view the proof of delivery photo for confirmation. Stretch-I can rate the shopping and delivery experience and provide feedback.

    Driver: 
        As a driver, I must upload a photo for proof of delivery and keep in contact with customer so they know when to expect their delivery or if they are delayed. I must refer to the delivery instructions so I know where to know how the delivery should take place (hand to hand or leave at a specified location). Stretch- I can record optional notes (pets, stairs, gate access).
     
     Admin:
        As the store manager, I can update products, prices, and inventory. I can see where the delivery is going, if the the delivery is on time, get feedback from the customer and driver.
        







# TJ Dash-
Problem: Trader Joes does not have a grocery store delivery service. It's a problem because it's very hard to park at the one in New Orleans, the store is very popular thus very busy, and the check out lines are long.


Objectives: Create TJ Dash App- Trader Joe's grocery delivery application. Will include a customer,a picker (shopper), and driver/delivery apps using Express API and Postgres.

My Plan: 
    1. Stack Choice:
         FrontEnd: React(Vite)- why? Single page application that is fast and cohesive

         Backend: Node.js/Express- why? Keep the project in one language, lightweigt -all I need to do is add the routes, middlewares, and connect to Postgres. Node.js is good at handling several customers engaged in different tasks such as ordering, paying, updating
         
          (note to self-services/adds functionality/endpoints, rules, database access, notifications, inventory importer)
         Database: PostgresSQL- My data is relational, so Postgres makes it easy to model instances where one customer has many orders or one order has many items. Postgres is good at consistency so slots do not get overbooked or a customer ends up paying twice.
    2. Code Editor- VS Code
         structure in VS Code
            tjDash
                apps/
                    customer/
                    shopper/
                    driver/
                    index/
                    messages/
                services/
                    api/
                infra/
                    db/
                     seeds/ (Store and Product CSV)
                images/
                docs/ pitch, ERDs (Entity-Relationship Diagram), notes, research, 
   3. API
        Endpoints: customer, shoppers, drivers, admin
        Request/response formats
        Error codes
   4. Database Design
        Entity relationship diagram (tables + relationships)
        Schema decisions
   5. Assumptions & Business Rules
        Fees: Expedited delivery fee
        taxes: flat %  or category-based
        Delivery-radius: 25 miles
        Substitutions: 
            Size-lock  (not allowed: different size unless customer confirms it).  
            Price Cap (overage %)-customer sets a limit on how much more they are willing to pay on a substitute can be- within 10% of original price.
        Mock Payments only (no real stripe)
    6. Pilot & Testing
        Pilot run plan (number of orders, testers, roles).
        KPIS tracked: fill rate, substitution rate, ontime %.
        Results & lessons learned.

        

                    






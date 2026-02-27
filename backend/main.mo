import Map "mo:core/Map";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Migration "migration";

(with migration = Migration.run)
actor {
  type MenuItem = {
    id : Text;
    name : Text;
    category : Text;
    price : Nat;
    description : Text;
    imageUrl : Text;
    available : Bool;
  };

  type OrderStatus = {
    #new;
    #pending;
    #served;
  };

  type OrderItem = {
    id : Text;
    name : Text;
    quantity : Nat;
    price : Nat;
  };

  type Order = {
    id : Text;
    tableNumber : Nat;
    items : [OrderItem];
    status : OrderStatus;
    timestamp : Int;
  };

  type Table = {
    id : Text;
    number : Nat;
    occupied : Bool;
  };

  let menuItems = Map.empty<Text, MenuItem>();
  let orders = Map.empty<Text, Order>();
  let tables = Map.empty<Text, Table>();

  menuItems.add(
    "1",
    {
      id = "1";
      name = "Pizza";
      category = "Main";
      price = 10;
      description = "Delicious cheese pizza";
      imageUrl = "https://example.com/pizza.jpg";
      available = true;
    },
  );

  menuItems.add(
    "2",
    {
      id = "2";
      name = "Pasta";
      category = "Main";
      price = 8;
      description = "Tasty tomato pasta";
      imageUrl = "https://example.com/pasta.jpg";
      available = true;
    },
  );

  tables.add("101", { id = "101"; number = 1; occupied = false });
  tables.add("102", { id = "102"; number = 2; occupied = false });

  public query ({ caller }) func listMenuItems() : async [MenuItem] {
    menuItems.values().toArray();
  };

  public query ({ caller }) func listOrders() : async [Order] {
    orders.values().toArray();
  };

  public query ({ caller }) func listTables() : async [Table] {
    tables.values().toArray();
  };

  public shared ({ caller }) func updateOrderStatus(orderId : Text, status : OrderStatus) : async () {
    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order not found") };
      case (?order) {
        let updatedOrder = { order with status };
        orders.add(orderId, updatedOrder);
      };
    };
  };

  public shared ({ caller }) func toggleMenuItemAvailability(itemId : Text) : async () {
    switch (menuItems.get(itemId)) {
      case (null) { Runtime.trap("Menu item not found") };
      case (?item) {
        let updatedItem = { item with available = not item.available };
        menuItems.add(itemId, updatedItem);
      };
    };
  };

  public shared ({ caller }) func updateTableStatus(tableId : Text, occupied : Bool) : async () {
    switch (tables.get(tableId)) {
      case (null) { Runtime.trap("Table not found") };
      case (?table) {
        let updatedTable = { table with occupied };
        tables.add(tableId, updatedTable);
      };
    };
  };

  public shared ({ caller }) func placeOrder(tableNumber : Nat, items : [OrderItem]) : async () {
    let orderId = tableNumber.toText() # "-" # Time.now().toText();
    let newOrder : Order = {
      id = orderId;
      tableNumber;
      items;
      status = #new;
      timestamp = Time.now();
    };
    orders.add(orderId, newOrder);
  };
};

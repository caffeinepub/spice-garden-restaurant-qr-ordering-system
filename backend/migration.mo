import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";

module {
  type OldMenuItem = {
    id : Text;
    name : Text;
    price : Nat;
    available : Bool;
  };

  type OldOrder = {
    id : Text;
    tableId : Text;
    items : [OldMenuItem];
    status : { #pending; #served };
  };

  type OldTable = {
    id : Text;
    number : Nat;
    occupied : Bool;
  };

  type OldActor = {
    menuItems : Map.Map<Text, OldMenuItem>;
    orders : Map.Map<Text, OldOrder>;
    tables : Map.Map<Text, OldTable>;
  };

  type NewMenuItem = {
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

  type NewOrder = {
    id : Text;
    tableNumber : Nat;
    items : [OrderItem];
    status : OrderStatus;
    timestamp : Int;
  };

  type NewTable = {
    id : Text;
    number : Nat;
    occupied : Bool;
  };

  type NewActor = {
    menuItems : Map.Map<Text, NewMenuItem>;
    orders : Map.Map<Text, NewOrder>;
    tables : Map.Map<Text, NewTable>;
  };

  public func run(old : OldActor) : NewActor {
    let newMenuItems = old.menuItems.map<Text, OldMenuItem, NewMenuItem>(
      func(_id, oldItem) {
        {
          oldItem with
          category = "Uncategorized";
          description = "";
          imageUrl = "";
        };
      }
    );

    let newOrders = old.orders.map<Text, OldOrder, NewOrder>(
      func(_id, oldOrder) {
        {
          id = oldOrder.id;
          tableNumber = 0; // Fallback value if conversion fails. TODO: Evaluate missing data
          items = oldOrder.items.map(
            func(oldItem) {
              {
                id = oldItem.id;
                name = oldItem.name;
                quantity = 1;
                price = oldItem.price;
              };
            }
          );
          status = switch (oldOrder.status) {
            case (#pending) { #pending };
            case (#served) { #served };
          };
          timestamp = 0;
        };
      }
    );

    { old with menuItems = newMenuItems; orders = newOrders };
  };
};

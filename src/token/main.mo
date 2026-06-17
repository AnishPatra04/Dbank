import Principal "mo:base/Principal";
import HashMap "mo:base/HashMap";
import Debug "mo:base/Debug";

actor Token {

  let owner : Principal =
    Principal.fromText(
      "2rxrt-nosxn-xposj-ftohh-tr4vp-wqj44-z65dv-vyp2i-mtfrn-stwml-cqe"
    );

  let totalSupply : Nat =
    1000000000;

  let symbol : Text =
    "DBK";

  let balances =
    HashMap.HashMap<Principal, Nat>(
      1,
      Principal.equal,
      Principal.hash
    );

  balances.put(owner, totalSupply);

  public query func balanceOf(
    account : Principal
  ) : async Nat {

    switch (
      balances.get(account)
    ) {

      case null 0;

      case (?balance) balance;
    };
  };

  public query func getSymbol()
    : async Text {

    symbol;
  };

  public shared(msg) func payOut()
    : async Text {

    Debug.print(
      debug_show(msg.caller)
    );

    if (
      balances.get(msg.caller)
      != null
    ) {

      return "Already claimed";
    };

    let amount : Nat =
      10000;

    let ownerBalance =
      await balanceOf(owner);

    if (
      ownerBalance < amount
    ) {

      return "Faucet empty";
    };

    balances.put(
      owner,
      ownerBalance - amount
    );

    balances.put(
      msg.caller,
      amount
    );

    return "Success";
  };

  public shared(msg) func transfer(
    to : Principal,
    amount : Nat
  ) : async Text {

    let fromBalance =
      await balanceOf(
        msg.caller
      );

    if (
      fromBalance < amount
    ) {

      return "Insufficient balance";
    };

    balances.put(
      msg.caller,
      fromBalance - amount
    );

    let toBalance =
      await balanceOf(to);

    balances.put(
      to,
      toBalance + amount
    );

    return "Success";
  };
};
import Time "mo:core/Time";
import List "mo:core/List";

actor {
  type Enquiry = {
    name : Text;
    phone : Text;
    email : Text;
    program : Text;
    className : Text;
    message : ?Text;
    timestamp : Time.Time;
  };

  let enquiries = List.empty<Enquiry>();

  public shared ({ caller }) func submitEnquiry(name : Text, phone : Text, email : Text, program : Text, className : Text, message : ?Text) : async () {
    let enquiry : Enquiry = {
      name;
      phone;
      email;
      program;
      className;
      message;
      timestamp = Time.now();
    };
    enquiries.add(enquiry);
  };

  public query ({ caller }) func getAllEnquiries() : async [Enquiry] {
    enquiries.toArray();
  };
};

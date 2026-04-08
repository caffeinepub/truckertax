import Common "common";

module {
  public type UserProfile = {
    name : Text;
    taxYear : Common.TaxYear;
  };
};

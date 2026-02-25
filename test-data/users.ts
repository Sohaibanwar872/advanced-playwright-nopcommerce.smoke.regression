/**
 * TEST DATA
 * Excel file: nopcommerce_test_cases.xlsx se liya gaya
 * Agar data change ho toh sirf ye file update karo
 */

export const ADMIN = {
  email:      process.env.NOP_USERNAME || "admin@yourstore.com",
  password:   process.env.NOP_PASSWORD || "admin",
  wrongEmail: "wrong@abc.com",
  wrongPass:  "wrongpass123",
};

// TC_CUST_002, 003, 004, 005, 007, 008
export const CUSTOMER = {
  firstName:   "John",
  lastName:    "Smith",
  email:       "john@example.com",
  newEmail:    `test_${Date.now()}@new.com`,  // har run mein unique email
  newPassword: "Test@123",
  role:        "Registered",
  invalidName: "xyzabc999",
};

// TC_PROD_002, 003, 005, 006, 007
export const PRODUCT = {
  name:         "Apple",
  invalidName:  "xyznotexist",
  newName:      `Test Product ${Date.now()}`,
  newPrice:     "100",
  category:     "Computers",
  manufacturer: "Apple",
};

// TC_ORD_002, 003, 004
export const ORDER = {
  id:        "1",
  status:    "Pending",
  startDate: "01/01/2024",
  endDate:   "31/12/2024",
};
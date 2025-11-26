let fullName = "   sathwik   ";
let email = "sathwik@example.com";

fullName = fullName.trim();

fullName = fullName.charAt(0).toUpperCase() + fullName.slice(1);

if (!email.includes("@")) {
  console.log("Invalid email address.");
} else {
  let domain = email.split("@")[1];
  console.log(`Hello ${fullName}, your email domain is ${domain}`);
}

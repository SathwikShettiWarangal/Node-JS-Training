function greetingGenerator(department, company) {
  return ({ firstName, lastName, timeOfDay }) =>
    `Good ${timeOfDay}, ${firstName} ${lastName}! Welcome to the ${department} department at ${company}.`;
}

const marketingGreeting = greetingGenerator("Marketing", "TechCorp");

console.log(
  marketingGreeting({
    firstName: "Alice",
    lastName: "Johnson",
    timeOfDay: "morning",
  })
);
console.log(
  marketingGreeting({
    firstName: "Bob",
    lastName: "Smith",
    timeOfDay: "afternoon",
  })
);
console.log(
  marketingGreeting({
    firstName: "Charlie",
    lastName: "Brown",
    timeOfDay: "evening",
  })
);

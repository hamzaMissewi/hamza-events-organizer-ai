// Simple script to update events in Convex database
const { execSync } = require("child_process");

// Update single event
function updateSingleEvent(title, updates) {
  console.log(`Updating: ${title}`);
  console.log(`Changes:`, updates);

  try {
    // Pass arguments as separate JSON strings
    const titleArg = JSON.stringify(title);
    const updatesArg = JSON.stringify(updates);

    const result = execSync(
      `npx convex run seed:updateEvent --prod ${titleArg} ${updatesArg}`,
      {
        encoding: "utf8",
        stdio: "inherit",
      }
    );
    console.log("✅ Update successful!");
  } catch (error) {
    console.error("❌ Update failed:", error.message);
  }
}

// Update multiple events
function updateMultipleEvents(eventUpdates) {
  console.log(`Updating ${eventUpdates.length} events...`);

  try {
    // Pass the updates array as a single JSON argument
    const updatesArg = JSON.stringify({ updates: eventUpdates });

    const result = execSync(
      `npx convex run seed:updateEvents --prod '${updatesArg}'`,
      {
        encoding: "utf8",
        stdio: "inherit",
      }
    );
    console.log("✅ Batch update successful!");
  } catch (error) {
    console.error("❌ Batch update failed:", error.message);
  }
}

// Alternative: Direct Convex function calls
function directUpdate() {
  console.log("🔧 Direct Convex Updates:\n");

  try {
    // Update single event
    console.log("=== Updating React Workshop ===");
    execSync(
      `npx convex run seed:updateEvent --prod '"React 19 Workshop: Master the New Features"' '{"ticketPrice": 999, "capacity": 60}'`,
      {
        encoding: "utf8",
        stdio: "inherit",
      }
    );

    console.log("\n=== Updating AI Meetup ===");
    execSync(
      `npx convex run seed:updateEvent --prod '"AI & Machine Learning Meetup - Building with LLMs"' '{"ticketPrice": 299, "capacity": 120}'`,
      {
        encoding: "utf8",
        stdio: "inherit",
      }
    );

    console.log("\n=== Updating Music Night ===");
    execSync(
      `npx convex run seed:updateEvent --prod '"Rap Music Night - Acoustic Sessions"' '{"ticketPrice": 699, "themeColor": "#ff6b6b"}'`,
      {
        encoding: "utf8",
        stdio: "inherit",
      }
    );
  } catch (error) {
    console.error("❌ Direct update failed:", error.message);
  }
}

// Run the direct update method
directUpdate();

console.log("\n🎉 Updates completed!");

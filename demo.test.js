const { Builder, By, until } = require("selenium-webdriver");

// Setting a longer time out since browser rendering can take a bit
jest.setTimeout(30000);

describe("Frontend Selenium Tests", () => {
  let driver;
  const baseUrl = "http://localhost:3000";

  beforeAll(async () => {
    // Initialize the Chrome driver before running tests
    driver = await new Builder().forBrowser("chrome").build();
  });

  afterAll(async () => {
    // Check if driver exists before trying to quit
    if (driver) {
      await driver.quit();
    }
  });
  // Test for the home page
  test("should open homepage", async () => {
    await driver.get(baseUrl);
    const title = await driver.getTitle();

    expect(title).toBe("Home");
  });
  // Test for the contact page
  test("should open contact page", async () => {
    // Navigate directly to the contact page
    await driver.get(`${baseUrl}/contact`);
    const title = await driver.getTitle();

    expect(title).toBe("Contact Us");
  });
  // Test for the email field and "More info coming to" message
  test("should sign up for more info via email", async () => {
    await driver.get(`${baseUrl}/contact`);

    const testEmail = "testuser@example.com";

    // Locate the input field by ID and enter the email
    const emailInput = await driver.findElement(By.id("formInput"));
    await emailInput.sendKeys(testEmail);

    // Locate the submit button and click it
    const submitButton = await driver.findElement(By.id("formSubmit"));
    await submitButton.click();

    // Wait for the message element to be rendered in the DOM
    const messageElement = await driver.wait(
      until.elementLocated(By.id("formMessage")),
      5000,
    );

    // Retrieve the text and check if it's the expected outcome
    const messageText = await messageElement.getText();
    expect(messageText).toBe(`More info coming to ${testEmail}`);
  });
});

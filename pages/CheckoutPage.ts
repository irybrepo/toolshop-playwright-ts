import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
}

export class CheckoutPage extends BasePage {
  readonly streetInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly countryInput: Locator;
  readonly postalCodeInput: Locator;
  readonly proceedAddressButton: Locator;
  readonly paymentMethodSelect: Locator;
  readonly confirmOrderButton: Locator;
  readonly orderSuccessMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.streetInput = page.getByTestId("street");
    this.cityInput = page.getByTestId("city");
    this.stateInput = page.getByTestId("state");
    this.countryInput = page.getByTestId("country");
    this.postalCodeInput = page.getByTestId("postal_code");
    this.proceedAddressButton = page.getByTestId("proceed-3");
    this.paymentMethodSelect = page.getByTestId("payment-method");
    this.confirmOrderButton = page.getByTestId("finish");
    this.orderSuccessMessage = page.getByTestId("payment-success-message");
  }

  async fillShippingAddress(address: ShippingAddress): Promise<void> {
    await this.streetInput.fill(address.street);
    await this.cityInput.fill(address.city);
    await this.stateInput.fill(address.state);
    await this.countryInput.fill(address.country);
    await this.postalCodeInput.fill(address.postalCode);
    await this.proceedAddressButton.click();
  }

  async selectPaymentAndConfirm(methodValue: string): Promise<void> {
    await this.paymentMethodSelect.selectOption(methodValue);
    await this.confirmOrderButton.click();
  }
}

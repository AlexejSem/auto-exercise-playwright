import {
    expect,
    Locator,
    Page,
} from '@playwright/test';
import { HeaderComponent } from './components';
import { BasePage } from '@helpers/page/page.helper';
import { TimeHelper } from '@helpers/time.helper';

export class LoginPage extends BasePage {
    readonly headerComponent: HeaderComponent;

    constructor(page: Page) {
        super(page);
        this.headerComponent = new HeaderComponent(page);
    }

    private get loginHeading(): Locator {
        return this.page.locator('h2:has-text("Login to your account")')
    }

    private get emailInput(): Locator {
        return this.page.locator('[data-qa="login-email"]');
    }

    private get passwordInput(): Locator {
        return this.page.getByRole(
            'textbox',
            {
                name: 'Password',
            }
        );
    }

    private get loginButton(): Locator {
        return this.page.locator('[data-qa="login-button"]');
    }

    private get errorMessage(): Locator {
        return this.page.locator('p[style="color: red;"]');
    }

    async open(): Promise<void> {
        await super.open('/login');
        await expect(
            this.loginHeading,
            'Login Heading is not visible.'
        ).toBeVisible({timeout: TimeHelper.secondsToMs(30)});
    }

    async login(email: string, password: string): Promise<void> {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async getErrorMessage(): Promise<string> {
        await expect(this.errorMessage).toBeVisible();
        return (await this.errorMessage.textContent()) ?? '';
    }

    async checkIfLoggedIn(): Promise<void> {
        await this.headerComponent.expectLogOutIsVisible();
    }
}
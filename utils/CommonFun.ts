import{Page} from '@playwright/test';
import * as XLSX from 'xlsx';
import path from 'path';
import { pathToFileURL } from 'url';


export class common {
    // CommonJS:
    static page: Page;
    static filePath = path.resolve(__dirname, '../meridian-pms (4).html');
    static fileUrl = pathToFileURL(this.filePath).href;

    //test data
    static readonly workbook = XLSX.readFile('TestData.xlsx');
    static readonly sheet1 = this.workbook.Sheets["Login_Data"]
    static readonly data : any[] = XLSX.utils.sheet_to_json(this.sheet1);
    static readonly username =this.data[0].username;
    static readonly password =this.data[0].password;
    //static readonly url =this.data[0].url;

    // Openapplication//
    static async openApp(){
        await this.page.goto(this.fileUrl)
    }
    //*****Login*****/
    static async login(){
        await this.page.locator('//input[@data-testid="login-username"]').fill(this.username);
        await this.page.locator('//input[@data-testid="login-password"]').fill(this.password);
        await this.page.getByRole('button',{name: 'Sign In'}).click();
        console.log("Logged In successfully");
    }

     // naviagte to Thin Client pages
    static async NavigtetoThinClinet(){
        await this.page.getByRole('button',{name: ' Thin Client'}).click();
    }
     // naviagte to Reporting pages
    static async NavigtetoReporting(){
        await this.page.getByRole('button',{name: ' Reports'}).click();
    }

    //logout
    static async logout(){
        await this.page.getByRole('button',{name: ' Log Out'}).click();
        console.log("Logged out successfully");
    }
        //wait statement
    static async waitstatement(){
        await this.page.waitForTimeout(3000);
        console.log("waited for 3 sec")
    }
}

import {test} from '@playwright/test';
import {common } from "../utils/CommonFun";
test('TC001', async({page})=>{
    common.page = page;
    await common.openApp();
    await common.login();
    await common.waitstatement();
    await common.NavigtetoReporting();
    await common.waitstatement();
    await common.NavigtetoThinClinet();
    await common.logout();
});
import {test} from '@playwright/test';
import {common } from "../utils/CommonFun";
import { fundmaster } from '../ThinClientpages/FundMaster';
test('TC002', async({page})=>{
    common.page = page;
    await common.openApp();
    await common.login();
    await common.waitstatement();
    await common.NavigtetoReporting();
    await common.waitstatement();
    await common.NavigtetoThinClinet();
    await fundmaster.dataretrieve()
    await fundmaster.addrow();
    await fundmaster.exporttoexcel(fundmaster.Current_AddPath);
    fundmaster.compareExcelData(fundmaster.Current_AddPath,fundmaster.Base_AddPath)
    await fundmaster.editrow();
    await fundmaster.exporttoexcel(fundmaster.Current_EditPath);
    fundmaster.compareExcelData(fundmaster.Current_EditPath,fundmaster.Base_EditPath)
    await fundmaster.deleterow();
    await fundmaster.exporttoexcel(fundmaster.Current_DeletePath);
    fundmaster.compareExcelData(fundmaster.Current_DeletePath,fundmaster.Base_DeletePath)
    await common.logout();
});
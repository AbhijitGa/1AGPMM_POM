# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TC002.spec.ts >> TC002
- Location: tests\TC002.spec.ts:4:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.textContent: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//tr').nth(1).locator('//td[2]')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]: M
      - generic [ref=e7]:
        - generic [ref=e8]: Meridian PMS
        - generic [ref=e9]: Fund Accounting & Performance Measurement Manager
    - generic [ref=e10]:
      - generic [ref=e11]: Signed in as analyst · 2026-08-23
      - button "Log Out" [ref=e12] [cursor=pointer]
  - generic [ref=e16]:
    - button "Thin Client" [ref=e17] [cursor=pointer]
    - button "Reports" [ref=e23] [cursor=pointer]
  - generic [ref=e27]:
    - button "Fund Master" [ref=e28] [cursor=pointer]
    - button "Portfolio Holdings" [ref=e31] [cursor=pointer]
    - button "Performance Returns" [ref=e32] [cursor=pointer]
  - main [ref=e33]:
    - generic [ref=e34]:
      - generic [ref=e35]:
        - heading "Fund Master" [level=2] [ref=e36]
        - paragraph [ref=e37]: Reference data for all funds under management.
      - generic [ref=e39]:
        - generic [ref=e40]:
          - generic [ref=e41]: Fund Account
          - combobox [ref=e42]:
            - option "Select Fund Account…"
            - option "All Funds" [selected]
            - option "MRD-EQ01"
            - option "MRD-FI02"
            - option "MRD-BL03"
            - option "MRD-EM04"
            - option "MRD-SC05"
            - option "BuyPinSet"
        - generic [ref=e43]:
          - generic [ref=e44]: As Of Date
          - textbox [ref=e45]: 2026-08-08
        - generic [ref=e46]:
          - generic [ref=e47]: Category
          - combobox [ref=e48]:
            - option "All Categories" [selected]
            - option "Equity"
            - option "Fixed Income"
            - option "Balanced"
            - option "Multi-Asset"
            - option "Emerging Markets"
        - generic [ref=e49]:
          - generic [ref=e50]: Geo Unit
          - combobox [ref=e51]:
            - option "All Regions" [selected]
            - option "North America"
            - option "Europe"
            - option "Asia Pacific"
            - option "Global"
        - button "Retrieve" [ref=e52] [cursor=pointer]
      - table [ref=e57]:
        - rowgroup [ref=e58]:
          - row [ref=e59]:
            - columnheader [ref=e60]
            - columnheader "Fund Code" [ref=e61]
            - columnheader "Fund Name" [ref=e62]
            - columnheader "Currency" [ref=e63]
            - columnheader "Inception Date" [ref=e64]
            - columnheader "Status" [ref=e65]
            - columnheader "Category" [ref=e66]
            - columnheader "Geo Unit" [ref=e67]
        - rowgroup [ref=e68]:
          - row [ref=e69] [cursor=pointer]:
            - cell [ref=e70]:
              - radio "select-row-MRD-EQ01" [ref=e71]
            - cell "MRD-EQ01" [ref=e72]
            - cell "Meridian Global Equity Fund" [ref=e73]
            - cell "USD" [ref=e74]
            - cell "2014-03-03" [ref=e75]
            - cell "Active" [ref=e76]
            - cell "Equity" [ref=e77]
            - cell "North America" [ref=e78]
          - row [ref=e79] [cursor=pointer]:
            - cell [ref=e80]:
              - radio "select-row-MRD-FI02" [ref=e81]
            - cell "MRD-FI02" [ref=e82]
            - cell "Meridian Core Fixed Income Fund" [ref=e83]
            - cell "USD" [ref=e84]
            - cell "2016-07-18" [ref=e85]
            - cell "Active" [ref=e86]
            - cell "Fixed Income" [ref=e87]
            - cell "North America" [ref=e88]
          - row [ref=e89] [cursor=pointer]:
            - cell [ref=e90]:
              - radio "select-row-MRD-BL03" [ref=e91]
            - cell "MRD-BL03" [ref=e92]
            - cell "Meridian Balanced Growth Fund" [ref=e93]
            - cell "EUR" [ref=e94]
            - cell "2018-01-09" [ref=e95]
            - cell "Active" [ref=e96]
            - cell "Balanced" [ref=e97]
            - cell "Europe" [ref=e98]
          - row [ref=e99] [cursor=pointer]:
            - cell [ref=e100]:
              - radio "select-row-MRD-EM04" [ref=e101]
            - cell "MRD-EM04" [ref=e102]
            - cell "Meridian Emerging Markets Fund" [ref=e103]
            - cell "USD" [ref=e104]
            - cell "2019-11-21" [ref=e105]
            - cell "Closed" [ref=e106]
            - cell "Emerging Markets" [ref=e107]
            - cell "Asia Pacific" [ref=e108]
          - row [ref=e109] [cursor=pointer]:
            - cell [ref=e110]:
              - radio "select-row-MRD-SC05" [ref=e111]
            - cell "MRD-SC05" [ref=e112]
            - cell "Meridian Small Cap Opportunities" [ref=e113]
            - cell "GBP" [ref=e114]
            - cell "2021-05-12" [ref=e115]
            - cell "Active" [ref=e116]
            - cell "Equity" [ref=e117]
            - cell "Europe" [ref=e118]
          - row [ref=e119] [cursor=pointer]:
            - cell [ref=e120]:
              - radio "select-row-BuyPinSet" [ref=e121]
            - cell "BuyPinSet" [ref=e122]
            - cell "SPI34267" [ref=e123]
            - cell "EUR" [ref=e124]
            - cell "2024-08-08" [ref=e125]
            - cell "Active" [ref=e126]
            - cell "Balanced" [ref=e127]
            - cell "North America" [ref=e128]
      - generic [ref=e130]:
        - generic [ref=e131]:
          - generic [ref=e132]: Row Action
          - combobox "Row Action" [ref=e133]:
            - option "Select Action…" [selected]
            - option "Add"
            - option "Edit" [disabled]
            - option "Delete" [disabled]
          - button "Go" [disabled] [ref=e134]
          - button "Export to Excel" [active] [ref=e137] [cursor=pointer]
        - generic [ref=e141]: 6 of 6 records
  - contentinfo [ref=e142]: Meridian PMS — a mock application for UI automation practice. All data is synthetic and generated in-browser.
```

# Test source

```ts
  24  |     static readonly EFundname = this.funddata[0].EFundname;
  25  |     static readonly ECurrency = this.funddata[0].ECurrency;
  26  |     static readonly EDate = this.funddata[0].EDate;
  27  |     static readonly EStatus = this.funddata[0].EStatus;
  28  |     static readonly ECategory = this.funddata[0].ECategory;
  29  |     static readonly EGeo = this.funddata[0].EGeo;
  30  |     static readonly Dfundcode = this.funddata[0].Dfundcode;
  31  |     // NEW: export paths pulled from Excel sheet
  32  |     static readonly Current_AddPath: string = this.funddata[0].Current_AddPath;
  33  |     static readonly Current_EditPath: string = this.funddata[0].Current_EditPath;
  34  |     static readonly Current_DeletePath: string = this.funddata[0].Current_DeletePath;
  35  |     static readonly Base_AddPath: string = this.funddata[0].Base_AddPath;
  36  |     static readonly Base_EditPath: string = this.funddata[0].Base_EditPath;
  37  |     static readonly Base_DeletePath: string = this.funddata[0].Base_DeletePath;
  38  | 
  39  |     //static objects
  40  |     static Fundmaster = ['button', { name: 'Fund Master' }] as const;
  41  |     static pagetitle: string = "//h2[normalize-space()='Fund Master']";
  42  |     static fundaccountselect: string = "//select[@data-testid='criteria-fund-account']";
  43  |     static asofdateselect: string = "//input[@type='date']";
  44  |     static categoryselect: string = "//select[@data-testid='criteria-category']";
  45  |     static geounitselect: string = "//select[@data-testid='criteria-geo-unit']";
  46  |     static retrievebutton: string = "//button[normalize-space()='Retrieve']"
  47  |     static actionselect: string = "//select[@id='row-action-select']";
  48  |     static gobutton: string = "//button[@data-testid='action-go']";
  49  |     static exportbutton: string = "//button[@data-testid='action-export']";
  50  |     static Fundcodeenter: string = "//input[@data-testid='field-fundCode']";
  51  |     static Fundnameenter: string = "//input[@data-testid='field-fundName']";
  52  |     static Currencyenter: string = "//select[@data-testid='field-currency']";
  53  |     static Inceptiondateenter: string = "//input[@data-testid='field-inceptionDate']";
  54  |     static statusenter: string = "//select[@data-testid='field-status']";
  55  |     static categoryenter: string = "//select[@data-testid='field-assetClass']";
  56  |     static geounitenter: string = "//select[@data-testid='field-geoUnit']";
  57  |     static savebutton: string = "//button[@data-testid='modal-save']";
  58  |     static cancelbutton: string = "//button[@data-testid='modal-cancel']"
  59  |     static rowsonpage: any = "//tr";
  60  |     //const totalrows = this.page.locator(this.rowsonpage);
  61  | 
  62  |     static async dataretrieve() {
  63  |         await this.page.getByRole(...this.Fundmaster).click();
  64  |         await expect(this.page.locator(this.pagetitle)).toHaveText("Fund Master");
  65  |         await this.page.locator(this.fundaccountselect).selectOption(this.account);
  66  |         await this.page.locator(this.asofdateselect).fill(this.asofdate);
  67  |         await this.page.locator(this.categoryselect).selectOption(this.category);
  68  |         await this.page.locator(this.geounitselect).selectOption(this.geounit);
  69  |         await this.page.locator(this.retrievebutton).click();
  70  |         console.log("data retrieved successfully");
  71  |         await this.page.waitForTimeout(3000);
  72  | 
  73  |     }
  74  |     static async addrow() {
  75  |         await this.page.locator(this.actionselect).selectOption('Add');
  76  |         await this.page.locator(this.gobutton).click();
  77  |         await this.page.locator(this.Fundcodeenter).fill(this.Afundcode);
  78  |         await this.page.locator(this.Fundnameenter).fill(this.Afundname);
  79  |         await this.page.locator(this.Currencyenter).selectOption(this.Acurrency);
  80  |         await this.page.locator(this.Inceptiondateenter).fill(this.Adate);
  81  |         await this.page.locator(this.statusenter).selectOption(this.Astatus);
  82  |         await this.page.locator(this.categoryenter).selectOption(this.Acategory);
  83  |         await this.page.locator(this.geounitenter).selectOption(this.Ageounit);
  84  |         await this.page.locator(this.savebutton).click();
  85  |         console.log("New Fund added successfully.")
  86  |         await this.page.waitForTimeout(3000);
  87  |         const totalrows = this.page.locator(this.rowsonpage);
  88  |         for (let i = 1; i <= await totalrows.count(); i++) {
  89  |             const fundcodeadded = (await totalrows.nth(i).locator("//td[2]").textContent());
  90  |             if (fundcodeadded === this.Afundcode) {
  91  |                 console.log("Verified New Fund added successfully.")
  92  |                 break;
  93  |             }
  94  |         }
  95  |         await this.page.waitForTimeout(1000);
  96  |     }
  97  | 
  98  |     static async editrow() {
  99  |         const totalrows = this.page.locator(this.rowsonpage);
  100 |         for (let i = 1; i <= await totalrows.count(); i++) {
  101 |             const fundcode = (await totalrows.nth(i).locator("//td[2]").textContent());
  102 |             if (fundcode === this.Efundcode) {
  103 |                 await totalrows.nth(i).locator("//td[1]").click();
  104 |                 break;
  105 |             }
  106 |         }
  107 |         await this.page.locator(this.actionselect).selectOption('Edit');
  108 |         await this.page.locator(this.gobutton).click();
  109 |         await this.page.locator(this.Fundcodeenter).fill(this.Ecfundcode);
  110 |         await this.page.locator(this.Fundnameenter).fill(this.EFundname);
  111 |         await this.page.locator(this.Currencyenter).selectOption(this.ECurrency);
  112 |         await this.page.locator(this.Inceptiondateenter).fill(this.EDate);
  113 |         await this.page.locator(this.statusenter).selectOption(this.EStatus);
  114 |         await this.page.locator(this.categoryenter).selectOption(this.ECategory);
  115 |         await this.page.locator(this.geounitenter).selectOption(this.EGeo);
  116 |         await this.page.locator(this.savebutton).click();
  117 |         console.log("Selected Fund edited successfully.")
  118 |         await this.page.waitForTimeout(1000);
  119 |     }
  120 | 
  121 |     static async deleterow() {
  122 |         const totalrows = this.page.locator(this.rowsonpage);
  123 |         for (let i = 1; i <= await totalrows.count(); i++) {
> 124 |             const fundcode = (await totalrows.nth(i).locator("//td[2]").textContent());
      |                                                                         ^ Error: locator.textContent: Test timeout of 30000ms exceeded.
  125 |             if (fundcode === this.Dfundcode) {
  126 |                 await totalrows.nth(i).locator("//td[1]").click();
  127 |                 break;
  128 |             }
  129 |         }
  130 |         await this.page.locator(this.actionselect).selectOption('Delete');
  131 |         this.page.on('dialog', async (dialog) => {
  132 |             dialog.accept();
  133 |         });
  134 |         await this.page.locator(this.gobutton).click();
  135 |         await this.page.waitForTimeout(1000);
  136 |     }
  137 | 
  138 |     static async exporttoexcel(targetpath:string) {
  139 |         const [download] = await Promise.all([
  140 |             this.page.waitForEvent('download'),
  141 |             this.page.locator(this.exportbutton).click()
  142 |         ]);
  143 |         //console.log(targetpath);
  144 |         await download.saveAs(targetpath);
  145 |         console.log("Exported data successfully.")
  146 |         await this.page.waitForTimeout(1000);
  147 |     }
  148 |     static compareExcelData(actualPath: string, basePath: string) {
  149 |         const actualData: any[] = XLSX.utils.sheet_to_json(
  150 |             XLSX.readFile(actualPath).Sheets[XLSX.readFile(actualPath).SheetNames[0]]
  151 |         );
  152 |         const baseData: any[] = XLSX.utils.sheet_to_json(
  153 |             XLSX.readFile(basePath).Sheets[XLSX.readFile(basePath).SheetNames[0]]
  154 |         );
  155 |         expect(actualData).toEqual(baseData);
  156 |         console.log('Excel data matched successfully.');
  157 |     }
  158 | 
  159 | }
```
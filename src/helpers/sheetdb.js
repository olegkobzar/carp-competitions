class sheetdb{
    constructor({scriptId,recordIdParam="recordId"}){
        this.url = `https://script.google.com/macros/s/${scriptId}/exec`;
        this.recordIdParam = recordIdParam
    }
    async getRow({recordId,action = "getRow",sheetName="DATA"}) {
        const url = this.url
        const recordIdParam = this.recordIdParam
        return new Promise((resolve,reject) => {
            fetch(`${url}?action=${action}&${recordIdParam}=${recordId}&sheetName=${sheetName}`)
                .then((response) => response.json())
                .then((data) => {
                    if(data.success){
                        resolve(data.row);
                    }else{
                        reject(data)
                    }

                });
        })

    }
    async getSheetRows({action = "getSheetRows",sheetName="DATA"}) {
        const url = this.url
        return new Promise((resolve,reject) => {
            fetch(`${url}?action=${action}&sheetName=${sheetName}`)
                .then((response) => response.json())
                .then((data) => {
                    if(data.success){
                        resolve(data.rows);
                    }else{
                        reject(data)
                    }

                });
        })
    }
    async findRows({action = "findRows",keyColumn,searchValue,sheetName="DATA"}) {
        const url = this.url
        return new Promise((resolve,reject) => {
            fetch(`${url}?action=${action}&keyColumn=${keyColumn}&searchValue=${searchValue}&sheetName=${sheetName}`)
                .then((response) => response.json())
                .then((data) => {
                    if(data.success){
                        resolve(data.rows);
                    }else{
                        reject(data)
                    }

                });
        })
    }

    async saveRecord({recordId,data,action = "saveRecord",sheetName="DATA"}) {
        const url = this.url
        return new Promise((resolve,reject) => {
            const formData = new FormData();
            const keysArr = Object.keys(data);


            keysArr.forEach((el) => {
                formData.append(el, data[el]);
            });

            const requestOptions = {
                method: "POST",
                mode: "no-cors",
                headers: { "Content-Type": "application/json","Accept":"application/json" },
                body: formData,
            };
            fetch(`${url}?action=${action}&recordId=${recordId}&sheetName=${sheetName}`, requestOptions)/*.then((response) => response.json())*/
                .then((response) => {
                    if(response.ok){
                        resolve();
                    }else{
                        resolve()
                    }

                });
        })
    }

    async saveBatch({data,action = "saveBatch",sheetName="DATA"}) {
        const url = this.url
        return new Promise((resolve,reject) => {
            const formData = new FormData();
            formData.append("records", JSON.stringify(data));
            const requestOptions = {
                method: "POST",
                mode: "no-cors",
                headers: { "Content-Type": "application/json","Accept":"application/json" },
                body: formData,
            };
            fetch(`${url}?action=${action}&sheetName=${sheetName}`, requestOptions)/*.then((response) => response.json())*/
                .then((response) => {
                    if(response.ok){
                        resolve();
                    }else{
                        resolve()
                    }

                });
        })
    }
}

export default sheetdb;

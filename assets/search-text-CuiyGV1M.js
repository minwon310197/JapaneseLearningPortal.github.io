function n(r){return String(r!=null?r:"").toLowerCase().replace(/đ/g,"d").normalize("NFD").replace(/(\p{Script=Latin})\p{Mark}+/gu,"$1").normalize("NFC")}export{n as f};

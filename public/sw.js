// न्यूनतम सर्विस वर्कर: ऐप की तरह इंस्टॉल हो सके, इसके लिए। कोई कैश नहीं — खेल हमेशा ताज़ा चलता है।
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",()=>{});

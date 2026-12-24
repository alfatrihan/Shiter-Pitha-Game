# শীতের পিঠা — Character and Scene Fixes

এই সংস্করণে Three.js procedural 3D scene-এর character rendering ঠিক করা হয়েছে:

- দাদির মুখের চোখ, নাক, ঠোঁট, চশমা ও বয়সের রেখা মাথার mesh-এর সামনে আনা হয়েছে, যাতে মুখ আর ফাঁকা/পেছন-ফেরা মনে না হয়।
- দাদির মাথার অনুপাত সামান্য ছোট করা হয়েছে এবং ঘোমটার কাপড় মাথার পেছনে সরিয়ে মুখ খোলা রাখা হয়েছে।
- শিশুদের মাথার অনুপাত সামান্য কমিয়ে চোখ, নাক ও মুখের mesh সামনে আনা হয়েছে।
- Camera framing সামান্য ঠিক করা হয়েছে, যাতে scene-এ character ও cooking area ভালোভাবে দেখা যায়।

**গুরুত্বপূর্ণ সীমাবদ্ধতা:** এই project-এ এখনো external sculpted/rigged GLB character asset নেই। চরিত্রগুলো Three.js geometry দিয়ে তৈরি procedural 3D model; তাই photorealistic human model-এর সমতুল্য নয়। কোনো character PNG/JPG sprite হিসেবে বসানো হয়নি।

# APK বানানোর নির্দেশিকা (Android)

এই ফোল্ডারটাই ওয়েবসাইট আর APK-এর মূল ফাইল। সব লাইব্রেরি (Three.js, ফন্ট, অডিও, ছবি) লোকাল, তাই ইন্টারনেট ছাড়াই চলে।

## পদ্ধতি: Capacitor (সবচেয়ে সহজ)

প্রয়োজন: Node.js (LTS), Android Studio, JDK 17.

```bash
mkdir shiter-pitha-app && cd shiter-pitha-app
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init "শীতের পিঠা" com.alfatrihan.shiterpitha --web-dir=www
```

এই ফোল্ডারের সব ফাইল `www/` নামের ফোল্ডারে কপি করুন (index.html সহ). তারপর:

```bash
npx cap add android
npx cap sync android
npx cap open android
```

Android Studio খুললে: **Build > Build Bundle(s) / APK(s) > Build APK(s)**। APK পাওয়া যাবে `android/app/build/outputs/apk/debug/` ফোল্ডারে।

ফোনে ইনস্টল করতে ফোনের "Unknown sources" অনুমতি দিন।

## Release APK (Play Store-এর জন্য)

Android Studio-তে: **Build > Generate Signed Bundle / APK** > keystore বানিয়ে release build নিন। keystore ফাইল হারালে পরে আপডেট দেওয়া যাবে না, তাই নিরাপদ জায়গায় রাখুন।

## পারফরম্যান্স নোট

- 3D দৃশ্য নিচু-RAM ফোনে স্বয়ংক্রিয়ভাবে হালকা হয়: পিক্সেল রেশিও ১, অ্যান্টি-অ্যালিয়াসিং বন্ধ, ঘাস কম, ফ্রেমরেট ৩০ FPS।
- শ্যাডো ম্যাপ বন্ধ করা হয়েছে (আগে সূর্যের আলো ০ থাকলেও প্রতি ফ্রেমে রেন্ডার হচ্ছিল)।
- কোনো বড় ফাইল বা নেটওয়ার্ক রিসোর্স লাগে না।

## ফাইল পরিবর্তনের সময়

যখন ওয়েবসাইট আপডেট করবেন, `www/` ফোল্ডার আপডেট করে আবার `npx cap sync android` চালান, তারপর APK নতুন করে বানান।

## ব্লিংক/ফ্ল্যাশ ফিক্স (v2)

- ক্লিকে একই স্ক্রিন আবার আঁকা হলে এন্ট্রি অ্যানিমেশন নতুন করে চলে না।
- ট্যাপ হাইলাইট ও টেক্সট-সিলেকশন ফ্ল্যাশ বন্ধ।
- ফোনে ব্লার (backdrop-filter) বন্ধ, 3D ক্যানভাসের ওপর রিপেইন্ট কমানো।

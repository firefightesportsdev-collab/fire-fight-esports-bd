FIRE FIGHT ESPORTS - ইউজার প্যানেল হোস্টিং গাইড
=============================================

এই ফোল্ডারে শুধু ইউজার প্যানেল আছে (public/ ফোল্ডারের ভেতর)।
অ্যাডমিন প্যানেল এখানে নেই, সেটা আপনার আলাদা জায়গা থেকে চলবে।

ধাপ ১: Node.js ইনস্টল (একবারই)
  nodejs.org থেকে LTS ভার্সন ইনস্টল করুন।

ধাপ ২: Firebase CLI ইনস্টল (একবারই)
  npm install -g firebase-tools

ধাপ ৩: Firebase-এ লগইন (একবারই)
  firebase login
  (ব্রাউজার খুলে আপনার Google অ্যাকাউন্ট দিয়ে সাইন ইন করুন)

ধাপ ৪: ডিপ্লয় করা
  এই ফোল্ডারে গিয়ে চালান:
  firebase deploy --only hosting

  শেষে একটা লিংক আসবে, যেমন https://fire-fight-esports.web.app

ধাপ ৫: Google লগইন চালু রাখুন (একবারই)
  Firebase Console > Authentication > Sign-in method > Google > Enable

ধাপ ৬: লগইন ডোমেইন অনুমোদন (খুবই জরুরি)
  Firebase Console > Authentication > Settings > Authorized domains
  এখানে আপনার হোস্টিং ডোমেইন যোগ করুন।
  (কাস্টম ডোমেইন ব্যবহার করলে সেটাও এখানে যোগ করতে হবে)
  না করলে Google ও ইমেইল লগইন ওই সাইটে কাজ করবে না।

ধাপ ৭: নিজের ডোমেইন (ঐচ্ছিক)
  Firebase Console > Hosting > Add custom domain
  সেখানে নির্দেশনা অনুযায়ী DNS রেকর্ড বসান।

ওয়েবসাইট চালুর আগে অবশ্যই যা করবেন
  1. ব্যানার ছবি বদলান: public/Banner 1.jpg, Banner 2.jpg, Banner 3.jpg-এ
     টপ-আপ সাইটের "DEV YASIN TOPUP" ব্র্যান্ডিং আছে। নিজের ব্যানার দিন।
     অথবা অ্যাডমিন প্যানেল থেকে আপলোড করা ব্যানার দেখাবে।
  2. Firebase Realtime Database Rules লিখে ডিপ্লয় করুন।
     এখন টাকার লেনদেন ব্রাউজার থেকে লেখা হয়, তাই Rules ছাড়া ঝুঁকি আছে।
  3. ছোট একটা টেস্ট করুন: নতুন অ্যাকাউন্ট খোলা, UID সেভ, ম্যাচে জয়েন।

আপডেট করার নিয়ম
  public/ ফোল্ডারের ফাইল বদলে আবার firebase deploy --only hosting চালান।

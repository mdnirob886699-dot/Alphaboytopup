# ALPHA BOY TOPUP

Free Fire টপ-আপ সাইট। UI বাংলা। হোস্টিং: Netlify (ফোল্ডার/zip drop, কোনো build নেই)।

## ফাইল
- index.html: পুরো UI, CSS আর মূল JS (state `S`, views `V`, localStorage)
- firebase.js: Google লগইন, Firestore অর্ডার, অ্যাডমিন, সেটিং sync
- firestore-rules.txt: Firebase Console-এ হাতে Publish করতে হয়
- img/: ছবি, লোগো, কভার ভিডিও

## ডাটা
- Firestore `site/config`: দাম, নম্বর, রং, ছবি (শুধু অ্যাডমিন লেখে)
- Firestore `orders/{TrxID}`: কাস্টমারের অর্ডার
- অ্যাডমিন ইমেইল firebase.js আর rules দুই জায়গায় আছে

## এখনকার অবস্থা
- পেমেন্ট মালিক হাতে যাচাই করে, ডায়মন্ড হাতে পাঠায়
- অটো টপ-আপ নেই। ওয়ালেট আর স্পিন লাইভে লুকানো

## অটো টপ-আপ যোগ করার নিয়ম
- সাপ্লায়ার API Key কখনো index.html বা firebase.js-এ রাখা যাবে না; সার্ভার ফাংশনের environment variable-এ থাকবে
- সার্ভার নিজে পেমেন্ট যাচাই করবে, দাম মিলিয়ে দেখবে, এক TrxID একবারই চলবে
- অনিশ্চিত ফল হলে অর্ডার আবার পাঠানো যাবে না

## Cloudflare Pages
All files are in the root (the old img/ folder is gone; _redirects keeps old img/ links working). No build command. Upload this zip with drag and drop.

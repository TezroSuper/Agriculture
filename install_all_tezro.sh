#!/bin/bash

# تمام ریپوز کی لسٹ
REPOS=("home" "bank" "shipment" "Agriculture" "education" "food" "hospitality" "legal" "tezro-admin-panel" "tezro-guardian-core")

echo "🚀 ٹیزرو ایکو سسٹم انسٹالیشن شروع ہو رہی ہے..."

for REPO in "${REPOS[@]}"; do
    if [ -d "$REPO" ]; then
        echo "📦 پیکجز انسٹال کیے جا رہے ہیں: $REPO"
        cd "$REPO"
        
        # اگر package.json موجود ہو تو انسٹال کریں
        if [ -f "package.json" ]; then
            # pnpm کا استعمال کریں تاکہ اسٹوریج کم سے کم استعمال ہو
            pnpm install --prefer-offline --frozen-lockfile
        else
            echo "⚠️ $REPO میں package.json نہیں ملا، سکپ کر رہے ہیں۔"
        fi
        cd ..
    else
        echo "❌ $REPO ڈائریکٹری نہیں ملی!"
    fi
done

echo "✅ تمام ماڈیولز کامیابی سے کنفیگر ہو گئے ہیں۔"

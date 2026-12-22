# Runway UnlimitedからMaxへの移行：月額より「採用された動画1本」の原価を見る

公開用原稿（Qiita / 日本語、外部投稿は承認後のみ）。執筆：AI Tools History Archive運営側。2026年12月22日時点の公開資料に基づく机上試算で、生成実験・顧客案件ではありません。

## 何が変わるか

[Runway公式移行案内](https://help.runwayml.com/hc/en-us/articles/52068047744019-Unlimited-plan-is-switching-to-Max)では2026年12月1日から段階移行、月額既存契約の次回3更新は無料、その後月額95米ドルとされています。Maxは月9,500クレジット。実際の移行日、残高、契約、対象モデル・生成モードは各アカウントで確認してください。

[MIXI Designの制作記録](https://design-note.mixi.co.jp/n/nda140a09ff16)では135秒の作品制作に複数モデルを用い、200回を超える試行と約34,000 Runwayクレジットが記録されています。試行錯誤のある制作工程を示す実例であり、以下の個人契約モデルと同じ料金体系と解釈するものではありません。

## 条件をそろえて比較

米国向け個人Webプラン、5秒・720p・24fps・16:9、承認済みクリップ月12本、1本あたり有料生成2回を仮定。繰越・他の用途・税・追加購入・年払い・音声・特殊出力形式・法人契約は含めません。

|候補|月額・付与数|1試行|月内試行可能数|24回必要数|
|---|---:|---:|---:|---:|
|Runway Max・Gen-4.5|US$95・9,500|60|158|1,440|
|Adobe Firefly Pro Plus・native Firefly Video|US$49.99・10,000|250|40|6,000|

出典：[Runway Max](https://help.runwayml.com/hc/en-us/articles/52067870667411-Max-plan-details)、[Gen-4.5](https://help.runwayml.com/hc/en-us/articles/46974685288467-Creating-with-Gen-4-5)、[Adobe価格](https://www.adobe.com/products/firefly/plans.html?loc=en_US)、[AdobeクレジットFAQ](https://helpx.adobe.com/creative-cloud/apps/generative-ai/generative-credits-faq.html)。モデル・出力指定ごとのレートを用い、広告の最大生成本数や別モデルのクレジットを混ぜていません。購入前に契約条件を確認してください。

人件費を1時間60ドル、準備・編集・レビュー合計2時間と仮定すると、採用1本あたりはRunwayが(95+120)/12=17.92ドル、Adobeが(49.99+120)/12=14.17ドル。生成品質・採用率が実測で同じという意味ではありません。

### リテイクが増えると結論が変わる

承認まで4回かかるなら48回。Runwayは2,880、Adobeは12,000クレジットとなり、後者は2,000不足。必要な追加料金を確認せず、月額49.99ドルで12本作れるとはいえません。契約差45.01ドル/月は、60ドル/時間の追加編集1時間だけで消えます。

### 最初の2カットで検証すること

1. 同じ非機密の素材、動画仕様、使い道、編集先を決め、原本・既存書き出しを保存する。
2. 有料試行、失敗、拒否、採用、準備・レビュー・編集時間を記録する。0採用なら採用原価は未確定。
3. 別ツールで同じ条件を検証し、素材の取り扱い・使用条件・編集先との互換性を確認する。
4. 代替で必要なカットが通らなければ、既存書き出し・静止画に戻すなどの期限内の代替策を決める。

[無料の採用カット原価計算ツール](https://ai-tools-history-archive.pages.dev/accepted-cut-calculator/?utm_source=qiita&utm_medium=article&utm_campaign=accepted-output-cost)は従量費・人件費を試算します（契約費は別計算）。[無料の比較と移行チェックリスト](https://ai-tools-history-archive.pages.dev/runway-max-production-budget/?utm_source=qiita&utm_medium=article&utm_campaign=accepted-output-cost)に条件をまとめました。

アカウント条件の未確定や制作工程の引き継ぎが判断を妨げている場合に限り、3製品までを比較する個別調査を暫定99ドルで承ります。[サンプル・見積もり窓口](https://ai-tools-history-archive.pages.dev/partners/transition-sample/?from=ai-preview-direct&utm_source=qiita&utm_medium=article&utm_campaign=accepted-output-cost#pilot-summary)。調査は見積もり方式で、利用料・生成実験・アカウント操作は含まず、節約や品質を保証しません。無料で判断できる場合は購入不要です。

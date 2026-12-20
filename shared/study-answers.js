window.STUDY_ANSWERS = {
  "version": "20261206-2",
  "sourceFile": "60_試験対策_AZ900学習範囲_理解度チェック40項目_回答解説_レビュー用_20261206.md",
  "sourceSha256": "4ae3ba94fd198b0d6381a586992bfb3ca4ff7ba89f17e0ec48dab3dea426ea95",
  "review": "2026-12-06 既存40回答および追加7回答・既存3補足・対応表について利用者確認を受領",
  "items": {
    "cloud": {
      "answer": "IaaSではMicrosoftが物理設備や仮想化基盤を管理し、利用者はゲストOS、ミドルウェア、アプリ、データ、アクセス設定等を管理します。PaaSではOSや実行基盤の管理もMicrosoft側へ移り、利用者は主にアプリ、データ、ID・権限、利用設定を管理します。",
      "points": [
        "例としてVMでは利用者がOSの更新を考えますが、通常のApp Serviceでは基盤OSの保守をMicrosoftが担います。",
        "PaaSでもデータ保護、アプリの脆弱性対策、権限設定の責任は残ります。"
      ],
      "criterion": "VMとPaaSの管理範囲の差、および両方に残る利用者の責任を一つずつ説明できる。",
      "note": "責任分界を明示。サービスごとの詳細や契約条件まで一律には断定しない。",
      "sources": [
        {
          "label": "クラウドの共同責任",
          "url": "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility"
        }
      ]
    },
    "models": {
      "answer": "パブリッククラウドは事業者が広く利用者に提供するクラウド、プライベートクラウドは特定組織専用のクラウドです。ハイブリッドクラウドは両者などを接続・連携して使う構成です。短期間で必要な資源を調達したい場合はパブリック、独自の管理・統制を重視する場合はプライベート、既存環境を残しつつクラウドを使う場合はハイブリッドが候補です。",
      "points": [
        "パブリックとは、業務データを誰でも閲覧できるという意味ではありません。",
        "プライベートクラウドは必ずしも自社建物内にあるとは限らず、組織専用であることがポイントです。"
      ],
      "criterion": "3つの違いと、各形態に適する場面を一つずつ挙げられる。",
      "note": "既存PDFの簡潔な定義に、配置場所と公開性の誤解を避ける説明を補足。",
      "sources": [
        {
          "label": "クラウドモデル",
          "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/5-define-cloud-models"
        }
      ]
    },
    "consumption": {
      "answer": "オンプレミスでは機器購入などを先に負担することが多い一方、クラウドの従量課金は利用した時間・容量・操作量等に応じて継続的に料金が発生します。初期の設備投資を抑えやすい反面、使い続ける資源や放置した資源にも費用が発生するため、利用量の監視と不要資源の整理が必要です。",
      "points": [
        "初期投資が減ることと、総費用が必ず安くなることは別です。",
        "VMの計算料金が止まる状態でも、ディスク等の料金が残ることがあります。全サービスの料金体系が同じではありません。"
      ],
      "criterion": "購入時の支出と利用中の支出を比較し、継続的なコスト管理が必要な理由を説明できる。",
      "note": "課金の具体額・停止操作の詳細は対象サービスの料金条件で確認する。",
      "sources": [
        {
          "label": "料金計算ツール",
          "url": "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/pricing-calculator"
        }
      ]
    },
    "service-model": {
      "answer": "IaaSは仮想マシン等の基盤を借り、利用者がOS、ミドルウェア、アプリを管理する方式です。PaaSは事業者が提供する実行基盤へアプリやデータを載せる方式で、基盤OSの保守負担を減らせます。SaaSは完成済みのアプリを利用する方式で、利用者は主にユーザー、権限、利用設定、データを管理します。",
      "points": [
        "自由なOS設定や既存ソフトの移行を重視するならIaaS、Webアプリの開発・運用へ集中するならPaaS、既存機能をそのまま業務に使うならSaaSが候補です。",
        "PaaSとSaaSも運用・設定の責任がゼロにはなりません。"
      ],
      "criterion": "同じ業務を実現する場合に、3方式で何を自分たちが管理するか比較できる。",
      "note": "SaaSは通常、任意の自作アプリをホストする基盤ではない点を明確化。",
      "sources": [
        {
          "label": "クラウドの共同責任",
          "url": "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility"
        }
      ]
    },
    "availability": {
      "answer": "高可用性は障害時にもサービスを利用し続けられるようにする性質で、複数台配置や障害分離、切替などで備えます。スケーラビリティは負荷に合わせて処理能力を増減できる性質で、VMサイズの変更や台数の増減などで対応します。",
      "points": [
        "高可用性の例は障害で1台が停止しても別の台が処理を継続する構成です。",
        "スケールアウトは台数を増やすこと、スケールアップは1台の性能を上げることです。自動化には設定や対応サービスが必要です。"
      ],
      "criterion": "障害対策と負荷対策を区別し、それぞれの具体策を一つ示せる。",
      "note": "複数台化だけで可用性が完成するとはせず、負荷分散・切替・依存先も考える。",
      "sources": [
        {
          "label": "可用性とスケーラビリティ",
          "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/2-high-availability-scalability-cloud"
        }
      ]
    },
    "predictable": {
      "answer": "信頼性は障害に対応・復旧しながら必要なサービスを継続する能力、予測可能性は性能や費用の見通しを立てやすいこと、管理容易性は設定・監視・自動化等を通じて管理しやすいことです。いずれもサービスを選ぶだけで完成するものではなく、設計、測定、運用と組み合わせます。",
      "points": [
        "バックアップ・復旧手順は信頼性、監視実績や見積もりに基づく容量・費用の予測は予測可能性を支えます。",
        "ポータル、コマンド、テンプレート、自動通知は管理の効率化に役立ちますが、運用判断そのものを不要にはしません。"
      ],
      "criterion": "3特性それぞれについて、運用で役立つ例を一つ挙げられる。",
      "note": "公式資料で性能とコストの予測可能性、管理手段の関係を補足。",
      "sources": [
        {
          "label": "信頼性と予測可能性",
          "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/3-reliability-predictability-cloud"
        },
        {
          "label": "管理容易性",
          "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/5-manageability-cloud"
        }
      ]
    },
    "regions": {
      "answer": "リージョンはデータセンターが配置される地域単位です。一部のリージョンは別のリージョンとペアを構成し、対応するサービスの地域冗長化等で利用されます。ソブリンリージョンは政府・規制等の要件に応じて分離されたクラウド環境に属する地域です。配置先は利用者との距離、データ所在地、利用可能サービス、可用性、料金等で選びます。",
      "points": [
        "すべてのリージョンにペアがあるわけではありません。",
        "ペアを知っているだけで、自作アプリやデータが自動的に複製・切替されるわけではありません。サービスと構成を確認します。"
      ],
      "criterion": "3概念を区別し、地域を選ぶ判断材料を二つ以上挙げられる。",
      "note": "PDFのリージョンペア説明を補足。自動DR・全地域ペアありという断定を避ける。",
      "sources": [
        {
          "label": "Azureの物理インフラ",
          "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure"
        },
        {
          "label": "リージョンペアと非ペア地域",
          "url": "https://learn.microsoft.com/en-us/azure/reliability/regions-paired"
        }
      ]
    },
    "zones": {
      "answer": "リージョンは地理的な地域単位で、可用性ゾーンは同一リージョン内の物理的に分離されたデータセンター群です。データセンターは機器が稼働する施設です。複数ゾーンに配置すると、施設やゾーン単位の障害へ備えられます。",
      "points": [
        "同一リージョン内のゾーン分散と、別リージョンへの分散は障害への備えの範囲が異なります。",
        "リージョン・サービス・プランによってゾーン対応が異なり、作成しただけで自動的にゾーン冗長になるとは限りません。"
      ],
      "criterion": "リージョンとゾーンを包含関係で説明し、どの障害に備えるか区別できる。",
      "note": "利用可能地域やプランを確認する必要性を補足。原稿のスライド番号とPDF頁を同一視しない。",
      "sources": [
        {
          "label": "Azureの物理インフラ",
          "url": "https://learn.microsoft.com/en-us/training/modules/describe-core-architectural-components-of-azure/5-describe-azure-physical-infrastructure"
        }
      ]
    },
    "hierarchy": {
      "answer": "基本的な管理階層は管理グループ→サブスクリプション→リソースグループ→リソースです。リソースはVM等の個別要素、リソースグループは関連資源をまとめる単位、サブスクリプションは課金や管理の境界、管理グループは複数サブスクリプションをまとめる単位です。",
      "points": [
        "同じ階層に集めることで、対象範囲を決めた権限管理やポリシー適用がしやすくなります。",
        "Microsoft EntraテナントはID管理の境界であり、リソースグループと同種の入れ物ではありません。"
      ],
      "criterion": "4段階の順序と役割を述べ、上位スコープで管理する利点を説明できる。",
      "note": "管理グループを加えた階層をPDFに合わせて整理。課金・ID・配置の境界は区別する。",
      "sources": [
        {
          "label": "Azureの管理基盤",
          "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/overview"
        }
      ]
    },
    "compute": {
      "answer": "VMはOSを含めて制御する実行環境、コンテナーはアプリと依存関係をまとめて実行する仕組み、Functionsはイベント等を契機に関数コードを動かすサービスです。既存サーバーの移行はVM、アプリの配布・実行環境を揃えたい場合はコンテナー、ファイル到着時の処理などはFunctionsが候補です。",
      "points": [
        "コンテナーは一般にホストOSのカーネルを共有しますが、ホストやオーケストレーションの管理範囲は利用サービスによって異なります。",
        "サーバーレスは物理サーバーがない意味ではなく、利用者が基盤の準備・管理を意識する範囲が小さいという意味です。"
      ],
      "criterion": "3方式の特徴と利用例を述べ、管理範囲が異なることを説明できる。",
      "note": "Functionsを常に従量課金・無制限実行と断定しない。プランによる差は詳細学習で確認。",
      "sources": [
        {
          "label": "Azure Computeの基礎",
          "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/"
        },
        {
          "label": "クラウドの共同責任",
          "url": "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility"
        }
      ]
    },
    "vm-options": {
      "answer": "Scale SetsはVM群をまとめて展開・管理し、設定に応じて台数を増減する仕組みです。可用性セットは複数VMを障害・更新ドメインへ分散して共通障害の影響を減らします。Azure Virtual Desktopは利用者へ仮想デスクトップやアプリを提供するサービスです。",
      "points": [
        "Scale Setsは規模調整、可用性セットは障害分離、Virtual Desktopはデスクトップ提供という主目的で区別します。",
        "可用性セットは自動スケールや別リージョンへの複製そのものではありません。"
      ],
      "criterion": "台数を増やしたい、配置障害へ備えたい、遠隔デスクトップを提供したい、の3場面で候補を選べる。",
      "note": "VM群の構成には複数方式があるため、すべてを同一構成VMのみと固定しない。",
      "sources": [
        {
          "label": "Azure Computeの基礎",
          "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/"
        }
      ]
    },
    "hosting": {
      "answer": "VMでWebアプリを動かす場合、利用者はOS、Webサーバー、ランタイム等の保守も考える必要があります。通常のApp ServiceはWebアプリやAPIをホストするPaaSで、Microsoftが基盤を管理するため、利用者は主にアプリ、構成、データ、アクセス制御へ集中できます。",
      "points": [
        "Web AppsはApp ServiceでWebアプリを提供する機能の呼び方で、完全に別の競合サービスではありません。",
        "PaaSでもアプリ更新、権限、ログ、スケール設定などは必要です。OSの自由度やプランの制約とのトレードオフがあります。"
      ],
      "criterion": "両者の運用分担と選択理由を説明し、PaaSでも残る作業を挙げられる。",
      "note": "App Serviceの一般的な基礎理解を対象とし、特殊な提供形態の詳細は含めない。",
      "sources": [
        {
          "label": "App Service概要",
          "url": "https://learn.microsoft.com/en-us/azure/app-service/overview"
        },
        {
          "label": "クラウドの共同責任",
          "url": "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility"
        }
      ]
    },
    "vm-resources": {
      "answer": "VMサイズはCPU・メモリ等の処理能力を決め、OSディスクはOSを保持し、必要に応じたデータディスクは業務データを保持します。NICはVNet内のSubnetへ接続するネットワーク要素で、プライベートIPが割り当てられます。公開IPは外部からの直接接続等に応じて検討します。",
      "points": [
        "NSGは通信の許可・拒否を制御し、必要な通信だけに絞るために利用します。",
        "公開IPや追加データディスクが全VMで必須とは限りません。サイズは価格やディスク・ネットワーク性能にも関係します。"
      ],
      "criterion": "サイズ、ディスク、NIC、VNet／Subnetの役割を説明し、任意構成の要素と区別できる。",
      "note": "ディスク方式の例外は深入りせず、すべてが追加ディスク必須という誤解を避ける。",
      "sources": [
        {
          "label": "Azure Computeの基礎",
          "url": "https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/"
        }
      ]
    },
    "vnet": {
      "answer": "VNetはAzure上に作る論理的なネットワークで、Subnetはそのアドレス空間を区切る単位です。例えば一つのVNet内でWeb用、アプリ用などのSubnetに分け、接続や制御の設計を整理します。",
      "points": [
        "Subnetを分けただけで必ず相互通信が遮断されるわけではありません。必要な通信制御を別途設計します。",
        "VNetはリソースグループのような管理上の入れ物とは異なり、通信の構成を表します。"
      ],
      "criterion": "VNet内にSubnetがある図を描き、管理単位との違いと分割する目的を説明できる。",
      "note": "既存第3回を根拠とし、分割と遮断の違いを補足。",
      "sources": [
        {
          "label": "VNet概要",
          "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview"
        }
      ]
    },
    "peering-dns": {
      "answer": "VNetピアリングは別々のVNet間でプライベートIPによる通信を可能にする接続です。Azure DNSはDNSの名前解決を支えるサービスです。接続は通信経路の確保、DNSは名前から接続先を特定するための機能で、目的が異なります。",
      "points": [
        "ピアリングを設定しても、別VNetの名前が自動的にすべて解決されるわけではありません。Private DNSや独自DNS等を検討します。",
        "Azure DNSには公開DNSゾーンのホスティングがあり、プライベート名の管理はAzure Private DNS等を用います。"
      ],
      "criterion": "名前解決が失敗する場合と、経路がない場合を区別して説明できる。",
      "note": "元の用語群は複数機能をまとめているため、公開DNSとPrivate DNSを混同しないよう補足。",
      "sources": [
        {
          "label": "VNetピアリング",
          "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
        },
        {
          "label": "ピアリングと名前解決",
          "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-manage-peering"
        }
      ]
    },
    "hybrid": {
      "answer": "Site-to-SiteのVPN Gatewayは一般にインターネットを通る暗号化トンネルで社内ネットワークとAzureを接続します。ExpressRouteは接続事業者等を通じ、公衆インターネットを経由しないプライベート接続を提供します。帯域、遅延、可用性、費用、導入期間等で選びます。",
      "points": [
        "VPN Gatewayには個人端末向けPoint-to-Siteなどの用途もあります。",
        "閉域接続であることと、通信が自動的に暗号化されることは別です。ExpressRouteの暗号化は要件に合わせて検討します。"
      ],
      "criterion": "VPNと閉域接続を区別し、選定条件を二つ挙げられる。",
      "note": "ExpressRouteを必ずVPNより安全・高速、または標準ですべて暗号化と断定しない。",
      "sources": [
        {
          "label": "ExpressRoute概要",
          "url": "https://learn.microsoft.com/en-us/azure/expressroute/expressroute-introduction"
        }
      ]
    },
    "endpoints": {
      "answer": "パブリックエンドポイントはサービスの公開側の接続点です。プライベートエンドポイントはVNet内のプライベートIPを持つNICを介してPrivate Link対応サービスへ接続する仕組みです。後者は社内からのプライベートな接続経路を設計する際に使います。",
      "points": [
        "公開側接続点があることと、無認証で誰でも使えることは別です。認証やファイアウォール等の制御が必要です。",
        "Private Endpointを作っただけでは、サービスの公開側アクセスが必ず無効になるわけではありません。名前解決も確認します。"
      ],
      "criterion": "利用するIP、経路、アクセス設定、DNSの観点で両者を比較できる。",
      "note": "原本PDFと第9回のDNS説明に、公開側アクセスの別設定を公式資料で補足。",
      "sources": [
        {
          "label": "Private Endpoint概要",
          "url": "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview"
        }
      ]
    },
    "nsg": {
      "answer": "NSGは送信元・宛先、ポート、プロトコル、方向、優先度等に基づき通信を許可・拒否する仕組みです。ルートテーブルは宛先ネットワークに対してどの経路・次ホップへ送るかを決めます。許可するかと、どこへ送るかは別の判断です。",
      "points": [
        "NSGで許可されていても、経路、DNS、接続先の待受け等に問題があれば通信できません。",
        "逆に経路があってもNSGで拒否されれば通りません。NSGは通常ステートフルな制御を行います。"
      ],
      "criterion": "NSGとルートを区別し、許可されていても通信不能となる別要因を挙げられる。",
      "note": "既存説明を軸とし、許可＝疎通保証ではない点を明確化。",
      "sources": [
        {
          "label": "NSG概要",
          "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
        }
      ]
    },
    "loadbalance": {
      "answer": "Azure Load Balancerは主にTCP／UDPのL4負荷分散、Application Gatewayはリージョン内のHTTP／HTTPSを扱うL7のWebトラフィック制御、Front Doorはグローバルな入口としてWebトラフィックの振り分けや配信最適化を行います。",
      "points": [
        "Webのパス等で振り分ける要件はApplication Gateway、複数地域のWebサービスの入口はFront Doorが候補です。",
        "Web向けWAFの利用可否と、L4負荷分散を同じ機能として扱わないことが重要です。"
      ],
      "criterion": "L4とL7、リージョン内とグローバルという軸で3サービスの用途を区別できる。",
      "note": "詳細な種類やSKUを網羅せず、元PDFを超える使い分けは公式比較資料で補足。",
      "sources": [
        {
          "label": "Azureの負荷分散比較",
          "url": "https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/load-balancing-overview"
        }
      ]
    },
    "storage": {
      "answer": "Storage AccountはAzure Storageの管理・アクセス等の基本単位です。Blobは画像・ログ等のオブジェクト、Filesは共有ファイル、Queueは処理を非同期につなぐメッセージ、Tableはキー・属性で扱うNoSQLデータの保存に使います。",
      "points": [
        "画像保存はBlob、共有フォルダが必要ならFiles、処理依頼の受け渡しはQueue、キーで取得するデータはTableが候補です。",
        "Queueはメッセージの受け渡し用であり、一般的なファイル置き場ではありません。"
      ],
      "criterion": "各保存方式に適するデータ・利用場面を一つずつ説明できる。",
      "note": "既存原稿のBlob・Files説明にQueue・Tableを補足。各機能はアカウント種類等の条件を確認する。",
      "sources": [
        {
          "label": "Azure Storage概要",
          "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-introduction"
        }
      ],
      "coverageSupplement": "Managed DisksはVMへ接続して使うブロックストレージです。Blobのオブジェクト保存、Filesの共有、Queueのメッセージ、TableのNoSQL保存と、VM用ディスクという用途を比較します。Managed Disksを、利用者が通常のStorage Account内に作るFiles共有等と同一視しません。"
    },
    "tiers": {
      "answer": "Hotは頻繁に使うデータ、Coolはアクセス頻度が低いデータ、Archiveは長期保管し通常すぐには取り出さないデータの候補です。保存料金が低い層ほど、読み出しや保持期間の条件も含めて選ぶ必要があります。Archiveのデータは利用前に再水和が必要で、即時読出し用途には向きません。",
      "points": [
        "頻繁な読み出しがあるデータを保存単価だけでArchiveへ移すと、費用や復旧時間の要件に合わない可能性があります。",
        "現行のBlobアクセス層にはColdもあります。この質問の3名称が全種類ではありません。"
      ],
      "criterion": "頻度、読出し費用、取出し時間、保持期間の観点を挙げて選択理由を説明できる。",
      "note": "元資料の3層を維持しつつColdの存在を補足。価格・再水和時間の固定値は記載しない。",
      "sources": [
        {
          "label": "Blobアクセス層",
          "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview"
        }
      ]
    },
    "redundancy": {
      "answer": "LRSは主に単一拠点内、ZRSは同一リージョン内の複数ゾーンへ同期複製します。GRSは主リージョン内をLRSで保護し別リージョンへ非同期複製、GZRSは主リージョン内をZRSで保護し別リージョンへ非同期複製します。ゾーン障害か地域全体の障害かで必要な備えが変わります。",
      "points": [
        "地域間複製は非同期のため、フェールオーバー時に直近の更新を失う可能性があります。",
        "冗長化は過去時点の復元用バックアップと同じではなく、誤削除対策も別途検討します。"
      ],
      "criterion": "4方式の複製範囲を説明し、ZRSとGZRSの違い、バックアップとの違いを述べられる。",
      "note": "GZRSと複製の同期・非同期の違いを公式資料で補足。",
      "sources": [
        {
          "label": "Azure Storage冗長性",
          "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
        }
      ]
    },
    "filemove": {
      "answer": "AzCopyはコマンドでデータをコピー・転送するツール、Storage ExplorerはGUIでストレージのデータを参照・管理するツールです。File SyncはWindowsファイルサーバーとAzure Filesを同期し、必要に応じてローカルをキャッシュとして使う仕組みです。",
      "points": [
        "大量コピーの自動化はAzCopy、画面で確認・操作したい場合はStorage Explorer、既存ファイルサーバーを残して同期する場合はFile Syncが候補です。",
        "継続的な同期は、一度だけのコピーや独立したバックアップと同じではありません。"
      ],
      "criterion": "転送・GUI管理・継続同期という用途で3つを選び分けられる。",
      "note": "原稿内の直接説明は不足するため、元PDFと公式資料を主根拠にする。",
      "sources": [
        {
          "label": "File Sync概要",
          "url": "https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-introduction"
        },
        {
          "label": "AzCopy概要",
          "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-v10"
        }
      ]
    },
    "migration": {
      "answer": "Azure Migrateは既存ワークロードの検出・評価やAzureへの移行を支援する仕組みです。Data Boxは専用の物理ストレージ機器へデータをコピーし、輸送してAzureへ取り込む方法です。回線だけでは期限内に移せない大量データの場合、Data Boxが候補になります。",
      "points": [
        "Data Boxはネットワーク回線を不要にする万能なシステム移行手段ではなく、主にデータ転送の方式です。",
        "データ量、回線速度、輸送期間、停止可能時間、利用可能地域等を比較して選びます。"
      ],
      "criterion": "移行の検出・評価と物理データ転送を区別し、Data Boxが適する条件を説明できる。",
      "note": "回答は元資料のAzure Migrateという名称に合わせる。公式サイトのAzure Catalystへの名称展開は末尾の留意事項で扱う。",
      "sources": [
        {
          "label": "移行評価の概要",
          "url": "https://learn.microsoft.com/en-us/azure/migrate/concepts-overview"
        },
        {
          "label": "Data Box概要",
          "url": "https://learn.microsoft.com/en-us/azure/databox/data-box-overview"
        }
      ]
    },
    "database": {
      "answer": "既存のSQL Server系なら、単一DB中心のPaaSとしてSQL Database、インスタンス機能や高い互換性が必要ならManaged Instanceが候補です。PostgreSQL／MySQLのアプリは対応するマネージドDBを検討します。Cosmos DBはNoSQLを中心としたデータモデルや分散要件に対応する選択肢です。",
      "points": [
        "まず既存エンジン・SQL・機能の互換性、次に可用性・性能・接続・費用・運用分担を確認します。",
        "マネージドでもデータ、スキーマ、権限、クエリやアプリの設計は利用者の責任です。名前だけで無改修移行可能とは判断できません。"
      ],
      "criterion": "5つの候補をエンジン・互換性・データモデルで比較し、PaaSで残る管理を説明できる。",
      "note": "SQL DatabaseとManaged Instanceの互換性の程度、各DBの詳細機能・価格は実案件時に再確認する。",
      "sources": [
        {
          "label": "Azure SQLの選択肢",
          "url": "https://learn.microsoft.com/en-us/azure/azure-sql/azure-sql-iaas-vs-paas-what-is-overview?view=azuresql"
        },
        {
          "label": "PostgreSQL概要",
          "url": "https://learn.microsoft.com/en-us/azure/postgresql/overview"
        },
        {
          "label": "MySQL概要",
          "url": "https://learn.microsoft.com/en-us/azure/mysql/flexible-server/overview"
        },
        {
          "label": "Cosmos DB概要",
          "url": "https://learn.microsoft.com/en-us/azure/cosmos-db/overview"
        }
      ]
    },
    "directory": {
      "answer": "Microsoft Entra IDはAzure、Microsoft 365、SaaS等のクラウドID・アクセス管理の基盤です。Entra Domain Servicesはドメイン参加、グループポリシー、LDAP、Kerberos／NTLM等を必要とするアプリ向けにマネージドなドメイン機能を提供します。",
      "points": [
        "Entra IDそのものが従来のAD DSと同じドメインコントローラーを提供するわけではありません。",
        "既存AD DS、Entra ID、Domain Servicesは同一製品ではなく、必要な認証方式とアプリの互換性で考えます。"
      ],
      "criterion": "クラウドへのサインイン基盤と、LDAP等の従来機能を必要とする場面を区別できる。",
      "note": "原稿のEntra ID説明を軸に、Domain Servicesの役割を公式資料で補足。",
      "sources": [
        {
          "label": "ADとEntra IDの比較",
          "url": "https://learn.microsoft.com/en-us/entra/fundamentals/compare"
        },
        {
          "label": "Entra Domain Services概要",
          "url": "https://learn.microsoft.com/en-us/entra/identity/domain-services/overview"
        }
      ]
    },
    "authentication": {
      "answer": "認証は本人確認、認可は確認した相手に何を許すかの判断です。SSOは一度のサインインを複数アプリで利用しやすくする仕組み、MFAは異なる種類の要素を組み合わせる認証、パスワードレスはパスワード入力に依存しない認証です。",
      "points": [
        "パスワードを2回入力してもMFAではありません。知識・所持・生体等の異なる要素を考えます。",
        "SSOはMFAの代わりではなく併用できます。パスワードレス方式によっては所持と生体等を組み合わせます。"
      ],
      "criterion": "認証と認可を区別し、SSO・MFA・パスワードレスの目的をそれぞれ述べられる。",
      "note": "原稿の簡略なMFA説明を、パスワード必須と誤解しない形で補足。",
      "sources": [
        {
          "label": "Entra認証の概要",
          "url": "https://learn.microsoft.com/en-us/entra/identity/authentication/overview-authentication"
        }
      ]
    },
    "external": {
      "answer": "外部IDは取引先や顧客など組織外の利用者のID・アクセスを扱う仕組みです。条件付きアクセスはユーザー、端末、場所、リスク等のシグナルを基に、アクセス拒否や追加認証等を求めるポリシーです。誰を扱うかと、どの条件で許すかは別の観点です。",
      "points": [
        "外部利用者を登録しただけで、必要なリソースの権限まで自動的に全て与えられるわけではありません。",
        "条件付きアクセスも業務権限の定義そのものではなく、サインインやセッションの条件を制御します。"
      ],
      "criterion": "外部利用者の受け入れと、アクセス条件の評価を分けて説明できる。",
      "note": "External IDの詳細なテナント構成やライセンスは本回答の対象外。",
      "sources": [
        {
          "label": "External ID概要",
          "url": "https://learn.microsoft.com/en-us/entra/external-id/external-identities-overview"
        },
        {
          "label": "条件付きアクセス概要",
          "url": "https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview"
        }
      ]
    },
    "rbac": {
      "answer": "Azure RBACでは、ユーザー・グループ・サービスプリンシパル等の主体に、操作を定義したロールを、特定スコープで割り当てます。スコープは管理グループ、サブスクリプション、リソースグループ、個別リソース等で、上位での割当ては下位にも影響します。",
      "points": [
        "例えば特定リソースグループの閲覧だけが必要なら、その範囲のReader等を検討します。",
        "サインインできることと、リソースを変更できることは別です。必要最小限の権限と範囲を選びます。"
      ],
      "criterion": "誰に・何を・どの範囲で、の3点で権限割当てを説明できる。",
      "note": "ロールや操作による例外はあるため、実務では割当てと有効権限を確認する。",
      "sources": [
        {
          "label": "Azure RBAC概要",
          "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/overview"
        }
      ]
    },
    "defense": {
      "answer": "ゼロトラストは暗黙に信頼せず明示的に検証し、最小権限と侵害を想定した設計を行う考え方です。多層防御はID、ネットワーク、アプリ、データ等の複数層で守る方法です。Defender for Cloudは構成上のリスクの把握・改善やワークロードの脅威保護を支援するサービスです。",
      "points": [
        "前二者は設計思想・防御方法で、Defender for Cloudはそれを支援する製品・機能です。",
        "サービス導入だけで対策が完成するわけではなく、推奨への対応、検知後の運用、適用範囲の確認が必要です。"
      ],
      "criterion": "考え方・方法・支援サービスを区別し、複数層で守る例を挙げられる。",
      "note": "Defenderの機能や有償プランの差を全て含む説明ではない。",
      "sources": [
        {
          "label": "条件付きアクセス概要",
          "url": "https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview"
        },
        {
          "label": "Defender for Cloud概要",
          "url": "https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction"
        }
      ]
    },
    "secrets": {
      "answer": "Key Vaultはシークレット、暗号鍵、証明書を保管・管理するサービスです。Entra ID Protectionはユーザーやサインインに関するリスクを検出・調査し、条件付きアクセス等による対応へつなげる仕組みです。機密情報の管理と、IDリスクの検出は別の役割です。",
      "points": [
        "アプリの接続情報を安全に管理したい場合はKey Vault、疑わしいサインインを評価したい場合はID Protectionが候補です。",
        "保管先を作るだけでは権限やローテーションは完成せず、検出だけでも自動対処が完了するとは限りません。"
      ],
      "criterion": "二つの利用場面を区別し、必要な設定・運用が残ることを説明できる。",
      "note": "元資料のIdentity Protectionという表記は現行資料のEntra ID Protectionに対応する。",
      "sources": [
        {
          "label": "Key Vault概要",
          "url": "https://learn.microsoft.com/en-us/azure/key-vault/general/overview"
        },
        {
          "label": "Entra ID Protection概要",
          "url": "https://learn.microsoft.com/en-us/entra/id-protection/overview-identity-protection"
        }
      ]
    },
    "cost": {
      "answer": "Pricing Calculatorは構成・利用量等の前提から導入前の概算費用を見積もります。Cost Managementは利用後の費用や傾向を分析し管理するために使います。タグは環境・部門・システム等の情報を付け、資源や費用の分類に役立てます。",
      "points": [
        "見積もりは請求額の保証ではありません。利用実績と差が出たら稼働時間、転送、保存量等を確認します。",
        "タグは付けただけで課金を止めたり、すべてのリソースへ自動継承されたりするものではありません。"
      ],
      "criterion": "見積もり・実績分析・分類の役割を区別し、見積もりと請求がずれる例を挙げられる。",
      "note": "タグで分類できる範囲や費用データへの反映条件は個別に確認する。",
      "sources": [
        {
          "label": "料金計算ツール",
          "url": "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/pricing-calculator"
        }
      ],
      "coverageSupplement": "Cost Managementでは費用の実績分析に加え、利用傾向に基づく将来費用の予測、予算と通知を利用します。予測は将来の請求額の保証ではありません。実績または予測を基準にしきい値を設けても、それだけで消費が停止するわけではありません。"
    },
    "discount": {
      "answer": "TCOは機器・保守・運用等を含む総保有コストの比較、予算は支出状況の監視、予約は対象資源の一定期間の利用コミットメントによる料金割引、Hybrid Benefitは条件を満たす既存ライセンス等をAzureで活用する仕組みです。費用比較・通知・割引という目的を分けます。",
      "points": [
        "Cost Managementの予算通知だけではリソースの利用は自動停止しません。",
        "料金の予約と、物理的な実行容量の確保は別です。割引やライセンスの適用条件を確認します。"
      ],
      "criterion": "4つの目的を区別し、予算を設定すれば料金上限で止まる、という誤解を説明できる。",
      "note": "TCO Calculatorの現行提供状況は本作業では確定しない。総費用比較という考え方を回答対象とし、具体的なライセンス適用判断は行わない。",
      "sources": [
        {
          "label": "予算と通知",
          "url": "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets"
        },
        {
          "label": "Azure予約",
          "url": "https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/save-compute-costs-reservations"
        },
        {
          "label": "Azure Hybrid Benefit",
          "url": "https://learn.microsoft.com/en-us/azure/cost-management-billing/scope-level/"
        }
      ]
    },
    "governance": {
      "answer": "Azure RBACは誰が何をできるか、Azure Policyは資源の構成が組織のルールに適合するか、リソースロックは誤削除・誤変更の防止、Purviewはデータの把握・分類・保護・ガバナンスを支援します。目的の異なる統制を組み合わせます。",
      "points": [
        "特定地域以外での作成を制御したいならPolicy、操作できる人を制限するならRBACが候補です。",
        "リソースロックは主に管理プレーンに作用し、保存データの操作をすべて禁止する仕組みではありません。削除禁止と読み取り専用の差もあります。"
      ],
      "criterion": "4手段を目的で区別し、具体例に適した手段を選べる。",
      "note": "Policyの効果は定義によって異なる。ロックは権限管理やデータ保護の代替としない。",
      "sources": [
        {
          "label": "Azure Policy概要",
          "url": "https://learn.microsoft.com/en-us/azure/governance/policy/overview"
        },
        {
          "label": "リソースロック",
          "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
        },
        {
          "label": "Purview概要",
          "url": "https://learn.microsoft.com/en-us/purview/purview"
        }
      ],
      "coverageSupplement": "削除禁止（CanNotDelete）は更新・読取りは許して削除を防ぎ、読み取り専用（ReadOnly）は管理プレーンの更新・削除も制限します。ただし一部の読取りに見える操作でも内部で変更系の処理を伴う場合があり、適用影響を確認します。いずれもデータ操作を全面的に禁止する仕組みではありません。"
    },
    "trust": {
      "answer": "Trust CenterはMicrosoftのセキュリティ・プライバシー・コンプライアンス等の方針を確認する公開情報の窓口です。Service Trust PortalではMicrosoftクラウドの監査報告書等の保証資料を参照できます。これらは設定を直接制御するPolicyやRBACとは役割が異なります。",
      "points": [
        "監査資料を読むことは、組織のAzure設定が自動的に準拠することを意味しません。",
        "Service Trust Portalの一部資料はサインインや契約への同意等が必要になる場合があります。"
      ],
      "criterion": "情報参照の窓口と技術的な制御手段を区別し、監査資料を探す場面を説明できる。",
      "note": "社内の監査資料・共有権限を取得した事実はない。一般的な用途のみを扱う。",
      "sources": [
        {
          "label": "Service Trust Portal",
          "url": "https://learn.microsoft.com/en-us/compliance/assurance/stp-get-started"
        }
      ]
    },
    "tools": {
      "answer": "Azure portalはブラウザで使うGUI、Azure CLIはコマンド形式の管理ツール、Azure PowerShellはコマンドレットによる管理ツールです。Cloud Shellはこれらを利用できるブラウザ上のシェル実行環境です。ツールと、それを動かす場所を区別します。",
      "points": [
        "単発の確認はGUI、反復・自動化はCLIやPowerShellが候補です。",
        "CLIやPowerShellはローカル端末等でも動かせます。Cloud Shellそのものが別の権限を自動的に与えるわけではありません。"
      ],
      "criterion": "GUI・コマンド・実行環境の関係を説明し、繰り返し作業で選ぶ理由を述べられる。",
      "note": "Cloud Shellの料金・保存方式は利用形態に依存するため、本回答では無料条件等を断定しない。",
      "sources": [
        {
          "label": "Cloud Shell概要",
          "url": "https://learn.microsoft.com/en-us/azure/cloud-shell/overview"
        }
      ]
    },
    "iac": {
      "answer": "IaCは構成をコードとして定義・管理する考え方です。ARMはAzureリソースの作成・更新・削除等を受け付ける管理基盤で、ARMテンプレートは望ましい構成を宣言的なJSONとして記述する方式です。パラメーターを分け、同じ定義を別環境へ再利用できます。",
      "points": [
        "コードはレビュー・変更履歴・再利用を行いやすくし、手作業の設定漏れを減らす助けになります。",
        "テンプレートがあれば常に安全というわけではなく、変更差分、権限、削除への影響、シークレットの扱いを確認します。"
      ],
      "criterion": "考え方・管理基盤・定義ファイルを区別し、再現性に役立つ理由を説明できる。",
      "note": "同じ定義で常に同じ実行結果を保証するものではなく、環境条件とデプロイモードを確認する。",
      "sources": [
        {
          "label": "Azureの管理基盤",
          "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/overview"
        }
      ]
    },
    "arc": {
      "answer": "Azure Arcはオンプレミスや他クラウド等の対応リソースをAzureの管理へつなげる仕組みです。BicepはAzureリソース構成を宣言的に記述する言語で、ARMを使ったデプロイに利用します。前者は管理対象の範囲、後者は構成の記述・展開という課題に対応します。",
      "points": [
        "Arcを有効にしても、対象のサーバーが自動的にAzureへ移設されるわけではありません。",
        "Bicepは管理画面やサーバー移行ツールではなく、構成定義を扱うための言語です。"
      ],
      "criterion": "オンプレ管理を統一したい場合と、Azure構成を再利用したい場合で使い分けられる。",
      "note": "ArcとBicepの組合せが常に必要という意味ではなく、独立した役割を比較する質問として整理。",
      "sources": [
        {
          "label": "Azure Arc概要",
          "url": "https://learn.microsoft.com/en-us/azure/azure-arc/overview"
        },
        {
          "label": "Bicep概要",
          "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/overview"
        }
      ]
    },
    "health": {
      "answer": "Advisorは資源の構成や利用状況を分析し、コスト・性能・信頼性・セキュリティ等の改善を提案します。Service Healthは利用環境に関係するAzure側の障害・計画メンテナンス・勧告等を確認するために使います。改善策を探すことと、事業者側の現在の影響を調べることを区別します。",
      "points": [
        "Azure側の障害情報だけで、自分のアプリの障害原因をすべて説明できるわけではありません。",
        "個別資源の正常性や自分のアプリのログ・メトリックも合わせて確認します。推奨事項も業務要件を見て適用します。"
      ],
      "criterion": "改善提案と障害・メンテナンス情報を使い分け、自分のシステム監視も必要と説明できる。",
      "note": "Service Health、Azure status、Resource Healthは関連するが同一表示ではない。必要に応じて詳細を補足する。",
      "sources": [
        {
          "label": "Advisor概要",
          "url": "https://learn.microsoft.com/en-us/azure/advisor/advisor-overview"
        },
        {
          "label": "Service Health概要",
          "url": "https://learn.microsoft.com/en-us/azure/service-health/overview"
        }
      ]
    },
    "monitor": {
      "answer": "Azure Monitorはメトリック・ログ・トレース等の収集、分析、通知等を支える監視基盤です。Log Analyticsではワークスペースに収集したログをクエリ等で調べます。Application Insightsはアプリの要求・失敗・依存先・応答時間等の可観測性を支え、アラートは条件を満たした際に通知・対応へつなげます。",
      "points": [
        "例えば応答時間やエラーを調べ、ログで状況を分析し、条件に達したら担当者へ通知する流れです。",
        "必要なデータの計装・収集設定、保持期間、費用、通知先を設計する必要があります。通知は自動修復と同じではありません。"
      ],
      "criterion": "何を収集し、どこで分析し、どの条件で誰へ通知するかの流れを説明できる。",
      "note": "既存第7回を根拠に、収集設定と対応運用が必要な点を補足。",
      "sources": [
        {
          "label": "Azure Monitor概要",
          "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview"
        }
      ]
    },
    "cloud-definition": {
      "answer": "クラウドコンピューティングは、サーバー、保存領域、ネットワーク、アプリ等のIT機能をネットワーク経由でサービスとして利用する考え方です。利用者は必要な資源を調達・調整し、事業者と分担して管理します。",
      "points": [
        "自社が物理機器を購入・保守する場合との違いが出発点です。",
        "クラウドでも利用者のデータ・権限・設定の管理は残ります。単にインターネットに接続することと同じではありません。"
      ],
      "criterion": "提供されるIT機能、サービスとしての利用、所有・管理範囲の違いを説明できる。",
      "note": "既存PDFのクラウド概念を独立した確認項目へ展開。",
      "sources": [
        {
          "label": "Microsoft公式の補足資料",
          "url": "https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/2-introduction-cloud-compute"
        }
      ]
    },
    "pricing-models": {
      "answer": "変動する需要や短期間の利用には、利用量に応じて支払う柔軟な従量課金が候補です。安定して使う対象資源では、予約や対象のSavings Plan等の利用コミットメントによる割引を検討します。必要な柔軟性と利用見通し、適用範囲、未使用時の負担等を比べます。",
      "points": [
        "予約は対象製品・資源の条件、Savings Planは対象サービスに対する時間当たり支出のコミットメント等、仕組みが異なります。",
        "割引は無条件ではなく、購入だけで計算資源の容量が保証されるわけでもありません。CapEx／OpExと料金の割引方式は別の分類です。"
      ],
      "criterion": "変動需要と継続利用での選び分けと、割引の条件・リスクを述べられる。",
      "note": "公式の価格モデル比較を確認する質問を追加。価格や割引率の固定値は用いない。",
      "sources": [
        {
          "label": "Microsoft公式の補足資料",
          "url": "https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/save-compute-costs-reservations"
        },
        {
          "label": "Savings Planの仕組みと予約との比較",
          "url": "https://learn.microsoft.com/en-us/azure/cost-management-billing/savings-plan/savings-plan-overview"
        }
      ]
    },
    "cloud-security-benefits": {
      "answer": "事業者が提供する物理基盤の保護や、サービスに応じた更新・防御機能を利用でき、利用者はID・権限・データ等に必要な対策へ注力できます。また共通のテンプレートやポリシーで構成を揃え、監査や準拠状況の把握をまとめて行えることが利点です。",
      "points": [
        "セキュリティは資産を守ること、ガバナンスは組織の方針に沿って利用を統制することです。",
        "クラウドを使うだけで安全・準拠済みになるのではなく、適切な設定、継続的な確認と対応が必要です。"
      ],
      "criterion": "利点を保護・統一・監査の観点で説明し、利用者に残る責任も述べられる。",
      "note": "個別サービスの名前当てから、クラウド利用の利点を説明する観点を補完。",
      "sources": [
        {
          "label": "Microsoft公式の補足資料",
          "url": "https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/4-security-governance-cloud"
        }
      ]
    },
    "storage-options": {
      "answer": "ストレージアカウントは管理とアクセスの基本単位で、種類によって利用できるサービス・性能・冗長性・料金が異なります。一般的な用途ではStandard汎用v2が候補となり、高性能なブロックBlob、ファイル共有、ページBlob等では対応するPremium等の選択肢を確認します。",
      "points": [
        "Standard／Premium、Blob／Files等のサービス、LRS／ZRS等の冗長性、Hot等のアクセス層は別の選択軸です。",
        "すべての種類がすべてのサービス・プロトコル・冗長性に対応するとは限りません。現行の対応表と必要な機能を照合します。"
      ],
      "criterion": "サービス・性能・冗長性・アクセス層を混同せず、要件に応じた選定手順を説明できる。",
      "note": "元PDFの保存サービス比較とは別に、アカウントの選択条件を追加。詳細SKUの暗記や固定価格は求めない。",
      "sources": [
        {
          "label": "Microsoft公式の補足資料",
          "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-overview"
        }
      ]
    },
    "cost-factors": {
      "answer": "資源の種類・サイズや構成、稼働時間・保存量・転送量等の使用量、地域、契約やサブスクリプションの条件、不要資源の保守・整理状況、Marketplace製品やライセンス等が費用に影響します。見積もりでは必要な資源と利用量の前提、割引・契約条件を揃えます。",
      "points": [
        "例えばVM本体だけでなくディスク、バックアップ、通信、ログ、ソフトウェアの料金も確認します。",
        "電源停止だけでは保存資源の費用が残る場合があります。不要な資源を安全に整理する運用も重要です。"
      ],
      "criterion": "要因を複数挙げ、構成と利用量、契約条件を分けて説明できる。",
      "note": "第10回の費用説明を、公式の費用要因の観点へ展開。",
      "sources": [
        {
          "label": "Microsoft公式の補足資料",
          "url": "https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/2-describe-factors-affect-costs-azure"
        }
      ]
    },
    "app-hosting-options": {
      "answer": "一般的なWebアプリやAPIで基盤管理を減らしたい場合はApp Service、アプリと依存関係をイメージとして配布したい場合は対応するコンテナー実行サービス、OSや既存ソフトへの自由な設定が必要ならVMが候補です。依存関係、管理範囲、拡張性、可用性、費用で比較します。",
      "points": [
        "コンテナーはパッケージ化・実行の方式で、App Serviceでも対応イメージを使えるため、選択肢は排他的とは限りません。",
        "コンテナーのホスト・オーケストレーションの管理範囲は使うサービスによって異なります。"
      ],
      "criterion": "3つの観点で利用例と管理分担を比較し、重なる選択肢もあることを説明できる。",
      "note": "既存hosting項目のVMとApp Serviceの比較に、コンテナーによるホスティングを補完。",
      "sources": [
        {
          "label": "Microsoft公式の補足資料",
          "url": "https://learn.microsoft.com/en-us/azure/app-service/overview"
        }
      ]
    },
    "tags": {
      "answer": "タグはEnvironment=Production等のキーと値を資源等に付け、部門、システム、環境、所有者等の観点で分類・管理するために使います。費用分析でもタグ別に集計することで負担先や使い方を確認しやすくなります。",
      "points": [
        "タグはアクセス権やネットワーク境界ではなく、付けただけで利用や課金が止まるものでもありません。",
        "親のタグが子資源へ当然に継承されるとは限りません。命名・付与ルールと対応サービスを確認し、機密情報を値に入れません。"
      ],
      "criterion": "具体的なキーと値を挙げ、分類の利点と権限管理との違いを説明できる。",
      "note": "既存cost項目の付随説明から、タグの目的を独立して確認する質問を追加。",
      "sources": [
        {
          "label": "Microsoft公式の補足資料",
          "url": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources"
        }
      ]
    }
  },
  "additionalSourceFile": "60_試験対策_AZ900学習範囲_理解度チェック追加7項目_回答解説_レビュー用_20261206.md",
  "additionalSourceSha256": "041687f8bd3246460204414566f601818fffed240fc954b1ad54625618331cc5",
  "coverageSourceFile": "60_試験対策_AZ900学習範囲_公式出題範囲対応表_レビュー用_20261206.md",
  "coverageSourceSha256": "4da86a4c2ec3c2cc3c25577ec9db6b2cd5e2283afec918155ea921a37b545614"
};

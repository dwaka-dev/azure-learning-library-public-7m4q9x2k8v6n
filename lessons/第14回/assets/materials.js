window.LESSON_DATA = {
  "lessonId": "azure-2026-14",
  "intro": "",
  "questions": "確認質問・まとめは原稿末尾に収録しています。",
  "scripts": [
    {
      "number": 1,
      "title": "第14回 管理・デプロイ系ツール",
      "text": "# スライド1　第14回 管理・デプロイ系ツール\n## 説明原稿\nそれでは、第14回のAzure勉強会を始めます。今回のテーマは「管理・デプロイ系ツール」です。これまでの講義では、仮想マシン、ネットワーク、ストレージ、データベース、認証、監視など、「Azureにはどのようなサービスがあるのか」を中心に学んできました。今回はそこから一段進んで、「それらを実際にどう作るのか」「どう管理するのか」「作ったリソースにどう接続するのか」を整理します。Azureでは、同じVMを作る場合でも、Azure Portalの画面から作る方法、CLIやPowerShellのコマンドから作る方法、IaCを使ってコードから展開する方法など、複数の選択肢があります。情報システム部の実務では、単にサービス名を知っているだけではなく、「この作業では何を使うべきか」を判断できることが重要です。今回は細かなコマンドの暗記ではなく、各ツールの役割と関係性を理解することを目標にします。\n## このスライドで伝えたいこと\n\n- Azureサービスを「知る」段階から「操作できる」段階へ進む回である。\n- 管理・デプロイ・接続という3つの視点で整理する。\n- ツール名の暗記ではなく、目的に応じた使い分けを理解する。\n"
    },
    {
      "number": 2,
      "title": "第14回の位置づけ",
      "text": "# スライド2　第14回の位置づけ\n## 説明原稿\n第14回がこれまでの講義のどこに位置するのかを確認します。第1回から第13回までは、Azureの基礎、ネットワーク、VM、ストレージ、認証・ID、セキュリティ、監視、データベースなど、「Azureに何があるのか」「それぞれ何のために使うのか」を学んできました。今回の第14回では、その知識を実際の操作につなげます。例えば、VMというサービスを知っていても、実務では「誰がVMを作るのか」「どのツールで作るのか」「作ったVMにはどう接続するのか」まで考える必要があります。そこで今回、Portal、CLI、PowerShell、ARM、IaCといった管理・デプロイの仕組みと、Bastion、RDP、SSHなどの接続方法を整理します。情報システム部では構成図や設計書を見る機会も多いため、「この箱はサービス」「この矢印は通信経路」「これは操作ツール」というように、役割を切り分けて読めるようになることも重要です。\n## このスライドで伝えたいこと\n- 第13回までは「Azureに何があるか」を中心に学んできた。\n- 第14回は「Azureをどう操作するか」に視点を切り替える。\n- AZ-900対策だけでなく、実際の設計・構築・運用につながる回である。\n"
    },
    {
      "number": 3,
      "title": "今日のゴール",
      "text": "# スライド3　今日のゴール\n## 説明原稿\n今日のゴールは大きく3つです。1つ目は、Azure Portal、Azure CLI、Azure PowerShell、Cloud Shellなどの管理ツールを区別できるようになることです。どれもAzureを管理できますが、画面操作なのか、コマンド操作なのか、実行する場所なのかという違いがあります。2つ目は、IaC、ARMテンプレート、Bicepといったデプロイの考え方を理解することです。「コードを書くこと」自体が目的なのではなく、同じ構成を繰り返し作れるようにすることがポイントです。3つ目は、Azureを管理することと、作成したリソースへ接続することを区別できるようになることです。例えばPortalとBastionはPortal画面上で連続して操作できることがありますが、役割は別です。講義終了時には、「この作業ならこの手段を使う」と理由付きで説明できる状態を目指します。\n## このスライドで伝えたいこと\n- 管理ツールの違いを説明できる。\n- IaCによるデプロイの考え方を説明できる。\n- 管理とリソース接続を区別し、目的に応じて手段を選べる。\n"
    },
    {
      "number": 4,
      "title": "Azureへのアクセスは大きく2種類",
      "text": "# スライド4　Azureへのアクセスは大きく2種類\n## 説明原稿\nここは今回の講義で特に重要なスライドです。Azureへのアクセスは、大きく2種類に分けて考えます。左側が「Azureを管理する」、つまり管理プレーンです。VMを作る、VNetの設定を変更する、Storageを削除する、権限を設定するといった操作はこちらです。代表的な入口がPortal、CLI、PowerShell、Cloud Shell、IaCなどです。一方、右側は「作成済みのAzureリソースへ接続する」側です。例えばWindows VMへログインする、Linux VMへSSH接続する、データベースへ接続してSQLを実行するといった操作です。こちらではBastion、RDP、SSH、DBクライアントなどが登場します。同じ「Azureへアクセスする」という言葉でも目的が違います。実務では、障害対応時に「Azureの設定を変更したいのか」「VMの中を確認したいのか」で必要な権限も経路も変わるため、最初に目的を切り分けることが大切です。この分類は第14回全体の基準として覚えてください。\n## このスライドで伝えたいこと\n- Azureそのものを管理する操作と、作成済みリソースを操作するアクセスは別物。\n- 「何をしたいのか」を先に判断する。\n- PortalとBastion、Azure RBACとOSログインなどを混同しない基礎になる。\n"
    },
    {
      "number": 5,
      "title": "ツール・経路・プロトコルは別物",
      "text": "# スライド5　ツール・経路・プロトコルは別物\n## 説明原稿\n次に、Azure構成図を読むときに非常に重要な3つの軸を整理します。1つ目は「ツール」です。何を使って操作するのかということで、Azure Portal、CLI、PowerShell、SSMSなどが該当します。2つ目は「経路」です。通信がどこを通るのかということで、Internet、VPN、ExpressRoute、Bastionなどが登場します。3つ目は「プロトコル」です。どの通信方式を使うのかということで、HTTPS、RDP、SSH、SQLなどです。この3つは独立した考え方です。例えば「Portalを使う」というのはツールの話であり、それだけで通信経路のすべてが決まるわけではありません。また「Bastionを使う」というのは接続を中継する仕組みの話であり、BastionからVMへの接続ではRDPやSSHが使われます。情報システム部で障害調査をするときも、「ツールの問題か」「経路の問題か」「プロトコルやポートの問題か」と切り分けられると、原因調査が格段にしやすくなります。\n## このスライドで伝えたいこと\n- ツール＝何を使うか。\n- 経路＝どこを通るか。\n- プロトコル＝どう通信するか。\n- 3つを分けて考えることが設計・障害対応の基本になる。\n"
    },
    {
      "number": 6,
      "title": "Azure Portalとは",
      "text": "# スライド6　Azure Portalとは\n## 説明原稿\nここから具体的な管理ツールを見ていきます。まずAzure Portalです。Azure Portalは、WebブラウザからAzureリソースを作成、設定、確認、監視するためのGUI、つまり画面ベースの管理入口です。例えばVMを作りたい場合、画面上でリソースグループ、リージョン、VMサイズなどを選択して作成できます。VNetやStorage、Databaseなども同様です。新人の皆さんが最初にAzureへ触れる場合は、Portalが最もイメージしやすいと思います。ただし、重要なのはPortalそのものがAzureリソースを直接作っているわけではないという点です。Portalから行った操作は管理要求としてAzure Resource Manager、ARMへ送られ、ARMが各リソースに反映します。また、Portalへサインインできたからといって何でも変更できるわけではありません。Entra IDで「誰なのか」を確認し、Azure RBACによって「何をしてよいのか」が決まります。実務では閲覧だけできる人、設定変更できる人、削除までできる人など、権限を分けることが一般的です。\n## このスライドで伝えたいこと\n- PortalはAzureをGUIで管理する代表的な入口。\n- 操作要求は最終的にARMへ送られる。\n- サインインと操作権限は別であり、Azure RBACが関係する。\n"
    },
    {
      "number": 7,
      "title": "Azure CLIとは",
      "text": "# スライド7　Azure CLIとは\n## 説明原稿\nAzure CLIは、コマンドラインからAzureを管理するためのツールです。CLIはCommand Line Interfaceの略です。Portalが画面をクリックして操作するのに対し、CLIでは文字で命令を入力します。Azure CLIのコマンドは基本的に`az`から始まります。スライドには`az login`や`az vm create`といった例がありますが、AZ-900ではこれらを暗記する必要はありません。重要なのは、CLIを使うとコマンドをスクリプトにして繰り返し実行しやすいという特徴です。例えば同じ設定を複数環境へ適用する場合、毎回Portalをクリックするより、決められたコマンドを実行する方が効率的な場合があります。また、WindowsだけでなくmacOSやLinuxでも利用できるため、特定OSに強く依存しない点も特徴です。CLIから送った操作も、最終的にはARMを通じてAzureリソースへ反映されます。「PortalとCLIでは入口が違うが、管理する対象と中心の仕組みは共通」と理解してください。\n## このスライドで伝えたいこと\n- Azure CLIは`az`コマンドでAzureを管理するツール。\n- 繰り返し作業や自動化に向いている。\n- コマンド暗記より、Portalとの役割の違いを理解する。\n- CLIの要求もARMへ送られる。\n"
    },
    {
      "number": 8,
      "title": "Azure PowerShellとは",
      "text": "# スライド8　Azure PowerShellとは\n## 説明原稿\nAzure PowerShellも、コマンドからAzureを管理するためのツールです。Azure CLIとの大きな違いは、PowerShellの仕組みやコマンドレットを使ってAzureを操作する点です。スライドには`Get-AzResource`や`New-AzVM`などの例がありますが、ここでも細かなコマンドを覚える必要はありません。Windowsサーバの管理やPowerShellスクリプトに慣れている組織では、既存の運用スキルやスクリプトと組み合わせやすい点がメリットになります。情報システム部でも、Windows系のサーバ運用でPowerShellを利用する場面があれば、その延長線上でAzureを扱えるとイメージすると分かりやすいです。Azure CLIとAzure PowerShellは競合する別サービスというより、「Azureをコマンドで管理するための異なる入口」です。どちらを使っても、管理要求はARMへ送られます。実務では、チームのスキルや既存スクリプト、運用標準に合わせて選択します。\n## このスライドで伝えたいこと\n- Azure PowerShellはPowerShellからAzureを管理するツール。\n- Windows／PowerShellに慣れた担当者には使いやすい。\n- CLIと目的は共通で、コマンド体系が異なる。\n- 管理の中心はどちらもARM。\n"
    },
    {
      "number": 9,
      "title": "Azure Cloud Shellとは",
      "text": "# スライド9　Azure Cloud Shellとは\n## 説明原稿\nCloud Shellは新人が混同しやすいので、特に注意してください。Cloud Shellは「Azure CLIとは別の第4のコマンド言語」ではありません。ブラウザ上でCLIやPowerShellを実行できる、Microsoftが提供するシェル環境です。Azure PortalからCloud Shellを起動すると、自分のPCへAzure CLIやPowerShellをあらかじめインストールしなくても、その場でコマンドを実行できます。つまりAzure CLIは「コマンドツール」、Cloud Shellは「そのコマンドを実行する場所」と考えると分かりやすいです。ブラウザから使えるため、学習や簡単な動作確認、スクリプトの実行などに便利です。一方で、実務では社内のセキュリティポリシーやアクセス制限もあるため、Cloud Shellを利用できるかどうかは環境ごとに確認が必要です。ここでは「Cloud Shellの中でCLIまたはPowerShellを使う」という関係をしっかり覚えてください。\n## このスライドで伝えたいこと\n- Cloud Shellはコマンドそのものではなく実行環境。\n- ブラウザからCLIやPowerShellを利用できる。\n- ローカル端末へのインストールなしで試しやすい。\n- 「Cloud Shell＝Azure CLI」ではない。\n"
    },
    {
      "number": 10,
      "title": "Portal・CLI・PowerShellの先にはARM",
      "text": "# スライド10　Portal・CLI・PowerShellの先にはARM\n## 説明原稿\nここまでPortal、CLI、PowerShellと複数の管理方法を見てきました。ここで一度、全体を一本につなげます。Portalで画面をクリックしても、CLIで`az`コマンドを実行しても、PowerShellから操作しても、最終的な管理要求はAzure Resource Manager、ARMへ送られます。つまりPortal、CLI、PowerShellは「入口」が違うだけです。裏側ではAzureの管理APIを通じてARMへ要求が届き、ARMがVM、VNet、Storage、Databaseなどの各リソースへ処理を反映します。この構造を理解すると、「PortalとCLIは別のAzureを操作しているわけではない」ということが分かります。実務でPortalからCLIへ操作方法を切り替えても、管理対象や権限の基本的な考え方が共通するのはこのためです。トラブル時にも、Portalだけの問題なのか、権限やARM側の要求処理に関係するのかという切り分けがしやすくなります。\n## このスライドで伝えたいこと\n- Portal・CLI・PowerShellは管理の入口。\n- 入口が違っても要求の行き先はARM。\n- ARMを理解すると各管理ツールを個別暗記せず関係で理解できる。\n"
    },
    {
      "number": 11,
      "title": "Azure Resource Managerとは",
      "text": "# スライド11　Azure Resource Managerとは\n## 説明原稿\nAzure Resource Manager、略してARMは、Azureリソース管理の中心となる管理基盤です。先ほど「中央受付」という表現を使いましたが、イメージとしては非常に近いです。PortalやCLIなどから「VMを作りたい」「VNetの設定を変更したい」という要求が来ると、ARMが要求を受け付け、認証や認可を確認し、対象となるリソースへ処理を渡します。実際にはMicrosoft.Compute、Microsoft.Network、Microsoft.Storageなど、各リソースを担当するResource Providerへ処理されます。ARMではリソースの作成・更新・削除だけでなく、アクセス制御、タグ、ロックなど、Azureを管理するための共通的な仕組みも扱います。ここで非常に重要なのが、「ARM」と「ARMテンプレート」は別物だという点です。ARMは管理基盤、ARMテンプレートはARMへ「こういう構成を作ってください」と渡すためのファイルです。この違いは後ほどもう一度確認します。\n## このスライドで伝えたいこと\n- ARMはAzureリソース管理の中央受付・共通基盤。\n- Portalなどの要求を受けて各Azureリソースへ処理する。\n- ARMとARMテンプレートは同じものではない。\n"
    },
    {
      "number": 12,
      "title": "Infrastructure as Codeとは",
      "text": "# スライド12　Infrastructure as Codeとは\n## 説明原稿\nここからはデプロイを自動化する考え方に進みます。Infrastructure as Code、略してIaCとは、VMやVNet、Storageなどのインフラ構成を、Portal上の手作業ではなく「コードとして定義・管理する」という考え方です。例えばPortalでVNetを作り、Subnetを作り、VMを作り、Storageを作る場合、人が順番に画面操作します。同じ環境をもう一度作る場合は、基本的に同じ操作を繰り返す必要があります。IaCでは、「VNetはこの設定」「VMはこのサイズ」「Storageはこの構成」といった望む状態をコードで定義し、それをARMへ渡して展開します。ここで大切なのは、IaCは製品名ではなく考え方だということです。AzureではARMテンプレートやBicepが、この考え方を実現する代表的な手段です。情報システム部の実務では、検証環境と本番環境を同じ構成にしたい場合などに、この考え方が非常に役立ちます。\n## このスライドで伝えたいこと\n- IaCはインフラをコードで定義・管理する考え方。\n- IaCそのものはAzureサービス名や製品名ではない。\n- ARMテンプレートやBicepはIaCをAzureで実現する手段。\n"
    },
    {
      "number": 13,
      "title": "なぜIaCを使うのか",
      "text": "# スライド13　なぜIaCを使うのか\n## 説明原稿\nでは、なぜわざわざインフラをコードで管理するのでしょうか。主な理由は3つです。1つ目は再現性です。同じコードを使うことで、同じ構成を繰り返し作りやすくなります。例えば検証環境では動いたのに、本番環境では設定が少し違って動かない、という問題を減らせます。2つ目は自動化です。複数のリソースを毎回人が画面操作して作るのではなく、一連の処理として展開できます。3つ目は標準化です。組織として決めた設定をコードに残すことで、担当者ごとの操作の違いや設定漏れを減らせます。つまりIaCの目的は「コードを書くこと」ではありません。「人の操作を覚えてもらう」のではなく「望む構成を残して再利用する」ことが目的です。情報システム部では、本番・検証・開発など複数環境を扱うことが多いため、この再現性と標準化は特に重要な考え方です。\n\n## このスライドで伝えたいこと\n- IaCのメリットは再現性・自動化・標準化。\n- 本番と検証など複数環境の差を減らせる。\n- 「コードを書くこと」より「同じ構成を安定して再現すること」が目的。\n"
    },
    {
      "number": 14,
      "title": "ARMテンプレートとは",
      "text": "# スライド14　ARMテンプレートとは\n## 説明原稿\nARMテンプレートは、Azureリソースの構成をJSON形式で記述するIaCの代表的な手段です。例えば「この名前のVNetを作る」「この設定のVMを作る」「このStorageを作る」といった、最終的に作りたい構成をテンプレートに記述します。そのテンプレートをARMへ渡すと、ARMが内容や依存関係を確認して必要なリソースを展開します。ここでもう一度、ARMとARMテンプレートを区別してください。ARMは管理基盤です。ARMテンプレートは、そのARMへ構成内容を渡すJSONファイルです。またARMテンプレートは、操作手順を上から順に書くというより、「最終的にこういう状態にしたい」という構成を宣言する考え方です。AZ-900ではJSONの細かな書き方を覚える必要はありません。「ARMテンプレート＝Azure構成をコードとして定義し、ARMへ渡して展開するIaCの手段」と説明できれば十分です。\n## このスライドで伝えたいこと\n- ARMテンプレートはJSON形式でAzure構成を定義する。\n- ARMそのものではなく、ARMへ構成を渡すファイル。\n- 複数リソースを同じ定義から繰り返し展開しやすい。\n"
    },
    {
      "number": 15,
      "title": "Bicepとは",
      "text": "# スライド15　Bicepとは\n## 説明原稿\nBicepは、Azure向けにインフラ構成をより簡潔に記述するためのIaC言語です。ARMテンプレートのJSONは非常に柔軟ですが、記述量が多くなりやすく、初めて見る人には読みにくい場合があります。Bicepでは、同じようなAzure構成をより短く、読みやすい形で記述できます。Bicepで書いた構成も最終的にはARMが処理できる形となり、ARMを通じてAzureリソースへ展開されます。ここで誤解してほしくないのは、「BicepがARMを置き換える」ということではありません。BicepはARMへ構成を渡すための、より記述しやすい方法です。ARMテンプレートとBicepは書き方が違いますが、「望むインフラ構成をコードで定義して繰り返し展開する」というIaCの目的は共通です。AZ-900ではBicepの細かな文法より、IaC、ARM、ARMテンプレートとの関係を理解してください。\n## このスライドで伝えたいこと\n- BicepはAzure向けの簡潔なIaC言語。\n- ARMを置き換えるサービスではない。\n- ARMテンプレートと目的は共通で、書き方が異なる。\n"
    },
    {
      "number": 16,
      "title": "Azure Arcとは",
      "text": "# スライド16　Azure Arcとは\n## 説明原稿\nAzure Arcは、Azureの外にあるリソースもAzureの管理体系へつなげ、一元的に管理しやすくするための仕組みです。対象としては、オンプレミスのサーバ、他クラウドのリソース、Kubernetes、エッジ環境などがあります。Azure Arcを利用すると、Azure Portalから管理対象を把握したり、Azure Policy、Azure MonitorなどAzureの管理・監視・ガバナンスの仕組みを広げて適用できるようになります。ここで一番重要な誤解防止ポイントは、「Azure Arcを使うとオンプレミスサーバがAzure VMへ移動する」という意味ではないことです。サーバの設置場所はそのままでも、Azureの管理対象として扱いやすくする仕組みです。情報システム部ではクラウドだけでなくオンプレミスも併存するため、「Azureへ全部移す」のではなく「複数環境を共通の管理体系で扱う」という考え方は実務でも重要です。\n## このスライドで伝えたいこと\n- Azure ArcはAzure外のリソースをAzureから管理するための仕組み。\n- オンプレミスや他クラウド、Kubernetesなどが対象。\n- 「Azureへ移行するサービス」ではなく「Azureの管理体系につなぐ仕組み」。\n"
    },
    {
      "number": 17,
      "title": "Azure Bastionとは",
      "text": "# スライド17　Azure Bastionとは\n## 説明原稿\nここからは管理プレーンではなく、作成済みリソースへの接続方法を見ていきます。Azure Bastionは、Azure VMへ安全にRDPやSSH接続するためのマネージドサービスです。典型的なイメージは、利用者PCからBastionまではHTTPSで接続し、BastionからVNet内のVMへPrivate IPを使ってRDPまたはSSHで接続します。これにより、VMそのものへPublic IPを直接付けたり、RDPの3389番やSSHの22番ポートをインターネットへ直接公開したりする必要を減らせます。ここでPortalとの違いを再確認してください。PortalはAzureそのものを管理する入口です。一方、Bastionは作成済みVMへ接続するための中継サービスです。Portal画面からBastionを起動することがあるため同じものに見えますが、役割は全く違います。実務ではBastionだけで安全性が決まるのではなく、VNet、NSG、経路、権限なども組み合わせて考えます。\n## このスライドで伝えたいこと\n\n- BastionはVMへのRDP／SSH接続を中継するサービス。\n- VMへPublic IPを直接持たせずに接続しやすくなる。\n- Portal＝Azure管理、Bastion＝VM接続という違いを覚える。\n"
    },
    {
      "number": 18,
      "title": "RDPとSSHの違い",
      "text": "# スライド18　RDPとSSHの違い\n## 説明原稿\nBastionの説明でRDPとSSHという言葉が出てきましたので、違いを整理します。RDPはRemote Desktop Protocolの略で、主にWindows VMへ接続するときに使います。画面、マウス、キーボードを使って、遠隔地のWindowsデスクトップを操作するイメージです。代表的なポート番号はTCP 3389です。一方SSHはSecure Shellの略で、主にLinux VMへの接続で利用します。基本的にはターミナルからコマンドを入力して操作し、代表的なポート番号はTCP 22です。重要なのは、RDPやSSHはAzureのサービス名ではないということです。オンプレミス環境でも利用される一般的なリモート接続プロトコルです。また、Bastionを使ったからRDPやSSHを使わないわけではありません。Bastionは接続を中継するサービスで、その先のVM接続にはRDPまたはSSHが使われます。「Bastionはサービス、RDP／SSHは通信方式」と区別してください。\n## このスライドで伝えたいこと\n- RDP＝主にWindows、GUI、TCP 3389。\n- SSH＝主にLinux、CLI、TCP 22。\n- RDP／SSHはAzureサービスではなく通信プロトコル。\n- BastionとRDP／SSHを混同しない。\n"
    },
    {
      "number": 19,
      "title": "通常接続できない場合の操作手段",
      "text": "# スライド19　通常接続できない場合の操作手段\n\n## 説明原稿\n通常はRDPやSSHでVMへ接続しますが、ネットワーク障害、NSG設定、OS側の問題などによって接続できないことがあります。その場合でもAzureには別の操作・復旧手段があります。1つ目がVM Run Commandです。VMへ通常ログインせず、Azure側からVM Agentを経由してコマンドやスクリプトを実行する方法です。設定確認や簡易的な復旧作業などに利用できます。2つ目がSerial Consoleです。通常のネットワーク経路に依存しにくいコンソール接続で、OSの起動やネットワーク設定に問題がある場合の調査・復旧に利用されます。また、DBやStorageの場合はRDPやSSHではなく、SQLクライアントやStorage向けの専用ツールを利用することもあります。ここで実務上重要なのは、「RDPを禁止したからVMへの操作手段が完全になくなった」とは限らないことです。アクセス制御やセキュリティ設計では、存在するすべての管理経路を把握する必要があります。\n## このスライドで伝えたいこと\n- RDP／SSHが使えなくても別の操作経路がある。\n- Run Commandはログインせずコマンド実行する手段。\n- Serial Consoleは障害時の切り分け・復旧手段。\n- セキュリティ設計では代替管理経路も含めて考える。\n"
    },
    {
      "number": 20,
      "title": "ミニテスト①",
      "text": "# スライド20　ミニテスト①\n## 説明原稿\nここで一度、管理ツールとARMの理解を確認します。まず問1です。「ブラウザ上でAzure CLIやAzure PowerShellを実行できる環境はどれか」。選択肢はAzure Arc、Azure Cloud Shell、Azure Bastion、ARMテンプレートです。少し考えてみてください。正解はB、Azure Cloud Shellです。Cloud Shellは新しいコマンド言語ではなく、CLIやPowerShellをブラウザ上で動かすための実行環境でした。続いて問2です。「Azure PortalやAzure CLIなどから送られた管理要求を受け取り、各リソースへ反映する中心的な管理基盤はどれか」。正解はC、Azure Resource Managerです。Portal、CLI、PowerShellは入口が違いますが、その先にARMがあります。ここで答えだけではなく、「なぜ他の選択肢ではないのか」を説明できることが重要です。BastionはVM接続、ExpressRouteはネットワーク経路、RDPは接続プロトコルです。\n## このスライドで伝えたいこと\n- Cloud Shell＝CLI／PowerShellの実行環境。\n- ARM＝Azure管理の中心。\n- AZ-900では似た用語を「役割」で見分けることが重要。\n"
    },
    {
      "number": 21,
      "title": "ミニテスト②",
      "text": "# スライド21　ミニテスト②\n## 説明原稿\n続いてIaCと接続方法の確認です。問3です。「Azureリソースの構成をコードとして定義し、同じ環境を繰り返し展開する考え方はどれか」。選択肢はRBAC、IaC、SLA、RDPです。正解はB、IaCです。IaCは製品名ではなく、インフラ構成をコードで管理する考え方でした。ARMテンプレートやBicepは、その考え方をAzureで実現する手段です。次に問4です。「VMにPublic IPを直接持たせず、Private IP経由でRDP／SSH接続するための代表的なAzureサービスはどれか」。正解はB、Azure Bastionです。ここでもPortalとの違いを思い出してください。PortalはAzure管理の入口、Bastionは作成済みVMへの接続を中継するサービスです。余裕があれば、「Azure Arcは何をするものだったか」も確認してください。答えは、Azure外のリソースをAzureの管理体系へつなぐ仕組みです。資料案でもIaCとBastionをこの2問で確認する構成としています。\n## このスライドで伝えたいこと\n- IaC＝構成をコードで管理する考え方。\n- ARMテンプレート／Bicep＝IaCの実現手段。\n- Bastion＝安全なVM接続を中継するAzureサービス。\n"
    },
    {
      "number": 22,
      "title": "第14回まとめ",
      "text": "# スライド22　第14回まとめ\n## 説明原稿\n最後に第14回全体を整理します。まずAzureを管理する入口として、Azure Portal、Azure CLI、Azure PowerShell、Cloud Shellがあります。操作方法は違いますが、管理要求はAzure Resource Manager、ARMへ集まり、ARMがVM、VNet、Storage、Databaseなどを管理します。Azure外のオンプレミスや他クラウドなども管理対象として広げたい場合にはAzure Arcという考え方があります。次に、同じ構成を繰り返し安全かつ効率的に作るための考え方がIaCです。AzureではARMテンプレートやBicepなどを使って構成をコードとして定義し、ARMへ渡して展開します。一方、作成済みVMへ入って操作したい場合は管理プレーンとは別に考えます。Azure Bastionを経由し、WindowsならRDP、LinuxならSSHというように接続します。今回一番覚えてほしいことは、個々のツール名ではありません。「何をしたいのか」を先に考え、その目的に応じて管理ツール、経路、プロトコルを選ぶことです。情報システム部の実務では、構成図を見たときに「これは管理の入口」「これは通信経路」「これは接続プロトコル」「ここが管理対象」と関係で読めることが大きな強みになります。第14回の内容は、AZ-900の試験対策であると同時に、Azureを安全に設計・構築・運用するための基礎でもあります。\n## このスライドで伝えたいこと\n- Portal／CLI／PowerShell／Cloud Shell → ARM → Azureリソースという関係を理解する。\n- IaC → ARMテンプレート／Bicep → ARMという関係を理解する。\n- Bastion → RDP／SSH → VMという接続側の関係を理解する。\n- 最後は必ず「目的→手段→対象」の順番で考える。\n# 講義終了時の確認質問と期待する回答\n## 確認質問1\n**質問：Azure Portal、Azure CLI、Azure PowerShellの違いは何ですか。また共通点は何ですか。**  \n**期待する回答：** PortalはGUI、CLIは`az`コマンド、PowerShellはPowerShellのコマンドレットを使うという操作方法の違いがある。共通点は、いずれもAzureを管理するための入口であり、最終的にはARMを通じてAzureリソースを管理することである。\n## 確認質問2\n**質問：Azure Cloud ShellとAzure CLIは同じものですか。**  \n**期待する回答：** 同じではない。Azure CLIはコマンドツールで、Cloud ShellはAzure CLIやPowerShellをブラウザ上で実行できる環境である。\n## 確認質問3\n**質問：Azure Resource Manager、ARMとは何ですか。**  \n**期待する回答：** PortalやCLIなどからのAzure管理要求を受け付け、認証・認可などを確認しながら各Azureリソースへ処理を反映する、Azureリソース管理の中心となる管理基盤である。\n## 確認質問4\n**質問：ARMとARMテンプレートは同じものですか。**  \n**期待する回答：** 同じではない。ARMはAzureの管理基盤、ARMテンプレートはAzure構成をJSONで記述してARMへ渡すIaCの手段である。\n## 確認質問5\n**質問：IaCを利用する主な理由を3つ挙げてください。**  \n**期待する回答：** 再現性、自動化、標準化。同じ環境を繰り返し作りやすくし、手作業や設定漏れ、担当者ごとの差を減らすため。\n## 確認質問6\n**質問：Bicepとは何ですか。ARMを置き換えるものですか。**  \n**期待する回答：** BicepはAzure向けのIaC言語で、ARMテンプレートより簡潔に構成を記述できる。ARMを置き換えるものではなく、最終的にはARMへ構成を渡してAzureリソースを展開する。\n## 確認質問7\n**質問：Azure Arcを使うとオンプレミスサーバがAzure VMへ移動するのでしょうか。**  \n**期待する回答：** 移動するわけではない。オンプレミスや他クラウドなどAzure外のリソースをAzureの管理体系へつなぎ、Azureから管理・監視・ガバナンスしやすくする仕組みである。\n## 確認質問8\n**質問：Azure PortalとAzure Bastionの役割の違いを説明してください。**  \n**期待する回答：** PortalはAzureそのものを管理するためのGUIの入口。Bastionは作成済みVMへRDPやSSHで安全に接続するための中継サービス。\n## 確認質問9\n**質問：RDPとSSHの違いは何ですか。**  \n**期待する回答：** RDPは主にWindows VMをGUIで操作するために使い、代表的なポートはTCP 3389。SSHは主にLinux VMをコマンドで操作するために使い、代表的なポートはTCP 22。どちらもAzure固有サービスではなく通信プロトコルである。\n## 確認質問10\n**質問：RDPやSSHでVMへ接続できない場合、他にどのような操作手段がありますか。**  \n**期待する回答：** VM Run CommandやSerial Consoleなどがある。Run Commandは通常ログインせずVM内でコマンドを実行する手段、Serial Consoleはネットワーク障害などの切り分け・復旧に使える操作経路である。\n## 最終確認質問\n**質問：今回の第14回を一言でまとめると、Azureを操作するときに最初に何を考えるべきですか。**  \n**期待する回答：** 「何のツールを使うか」から考えるのではなく、まず「何をしたいのか」を考える。Azureそのものを管理したいのか、作成済みリソースへ接続したいのかを判断し、その目的に合わせてツール・経路・プロトコルを選ぶ。"
    }
  ],
  "manuscriptSource": "40_講師原稿_第14回_管理デプロイ系ツール_完成版.md",
  "titles": {
    "main": [
      "第14回 管理・デプロイ系ツール",
      "第14回の位置づけ",
      "今日のゴール",
      "Azureへのアクセスは大きく2種類",
      "ツール・経路・プロトコルは別物",
      "Azure Portalとは",
      "Azure CLIとは",
      "Azure PowerShellとは",
      "Azure Cloud Shellとは",
      "Portal・CLI・PowerShellの先にはARM",
      "Azure Resource Managerとは",
      "Infrastructure as Codeとは",
      "なぜIaCを使うのか",
      "ARMテンプレートとは",
      "Bicepとは",
      "Azure Arcとは",
      "Azure Bastionとは",
      "RDPとSSHの違い",
      "通常接続できない場合の操作手段",
      "ミニテスト①",
      "ミニテスト②",
      "第14回まとめ"
    ],
    "extra": [
      "第14回 管理・デプロイ系ツール 補足資料",
      "Azureリソースへアクセスする完全版（①～⑫）",
      "①～⑪ Azureリソース利用方法の整理",
      "① Azure Portal",
      "② Azure CLI",
      "Azure CLIログイン障害の発生から解消まで",
      "Azure CLIログイン～ログアウトの流れ",
      "Azure CLIでAzureリソースを操作してみる",
      "③ Azure PowerShell利用環境整備の流れ",
      "Azure PowerShellログインからログアウトまでの流れ（エラー例）",
      "Azure PowerShellログインからログアウトまでの流れ（接続手順）",
      "Azure PowerShellでAzureリソースを操作してみる",
      "④ Azure Cloud Shellの利用方法",
      "Azure Cloud Shellの認証について",
      "Azure Cloud Shellの利用設定について",
      "Azure Cloud Shell（Bash）でAzureリソースを操作してみる",
      "Azure Cloud Shell（PowerShell）でAzureリソースを操作してみる",
      "⑤ Azure REST APIの基本イメージと利用方法",
      "Azure REST APIの実際の操作手順とコマンド例",
      "Azure REST APIの認証（アクセストークン取得）",
      "Azure REST APIのURI構成とHTTPメソッド",
      "Portal・CLI・PowerShellとREST APIの違いまとめ",
      "⑥ Azure SDKの基本イメージと利用方法",
      "Azure SDK実際の操作手順とコード例（Python）",
      "Azure SDK認証（アクセストークン取得）の方法",
      "Azure SDKの種類とARM／データ操作の違い",
      "Portal・CLI・PowerShell・REST API・SDKの比較",
      "⑦ Azure Bastionの利用方法（Windowsサーバー）",
      "Azure Bastionの利用方法（Linuxサーバー）",
      "NSG／FWをBastion用に追加設定していないのに接続できた理由",
      "Azure Bastionの課金体系",
      "Azure Bastionの「SKU（サービスの提供レベル・機能グレード）」",
      "⑧ RDPの利用方法（Azure Portalを利用する場合）",
      "RDPの利用方法（Azure Portalを利用しない場合）",
      "⑨ SSHの利用方法",
      "⑩ Azure VM Run Commandの利用方法",
      "Azure VM Run Commandの利用方法―できること・できないこと",
      "⑪ Azure VM Serial Consoleの利用方法",
      "Windowsサーバーへの接続ツール（クライアント）代表例",
      "Linuxサーバーへの接続ツール",
      "Azure PaaS DBへの接続ツール",
      "Azureストレージへの接続ツール（クライアント）代表例",
      "その他のAzureリソース専用クライアント"
    ]
  },
  "mappingNotes": {
    "0": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "1": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "2": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "3": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "4": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "5": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "6": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "7": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "8": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "9": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "10": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "11": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "12": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "13": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "14": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "15": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "16": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "17": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "18": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "19": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "20": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。",
    "21": "同じ主題の原稿を表示（タイトル照合による参考対応）。原稿内の番号は原資料の表記です。"
  },
  "relatedScripts": {},
  "main": {
    "pages": [
      "assets/images/main_001.webp",
      "assets/images/main_002.webp",
      "assets/images/main_003.webp",
      "assets/images/main_004.webp",
      "assets/images/main_005.webp",
      "assets/images/main_006.webp",
      "assets/images/main_007.webp",
      "assets/images/main_008.webp",
      "assets/images/main_009.webp",
      "assets/images/main_010.webp",
      "assets/images/main_011.webp",
      "assets/images/main_012.webp",
      "assets/images/main_013.webp",
      "assets/images/main_014.webp",
      "assets/images/main_015.webp",
      "assets/images/main_016.webp",
      "assets/images/main_017.webp",
      "assets/images/main_018.webp",
      "assets/images/main_019.webp",
      "assets/images/main_020.webp",
      "assets/images/main_021.webp",
      "assets/images/main_022.webp"
    ],
    "previews": [
      "assets/images/main_preview_001.webp",
      "assets/images/main_preview_002.webp",
      "assets/images/main_preview_003.webp",
      "assets/images/main_preview_004.webp",
      "assets/images/main_preview_005.webp",
      "assets/images/main_preview_006.webp",
      "assets/images/main_preview_007.webp",
      "assets/images/main_preview_008.webp",
      "assets/images/main_preview_009.webp",
      "assets/images/main_preview_010.webp",
      "assets/images/main_preview_011.webp",
      "assets/images/main_preview_012.webp",
      "assets/images/main_preview_013.webp",
      "assets/images/main_preview_014.webp",
      "assets/images/main_preview_015.webp",
      "assets/images/main_preview_016.webp",
      "assets/images/main_preview_017.webp",
      "assets/images/main_preview_018.webp",
      "assets/images/main_preview_019.webp",
      "assets/images/main_preview_020.webp",
      "assets/images/main_preview_021.webp",
      "assets/images/main_preview_022.webp"
    ],
    "source": "30_教材_第14回_管理デプロイ系ツール_講義用投影資料_完成版.pdf"
  },
  "extra": {
    "pages": [
      "assets/images/extra_001.webp",
      "assets/images/extra_002.webp",
      "assets/images/extra_003.webp",
      "assets/images/extra_004.webp",
      "assets/images/extra_005.webp",
      "assets/images/extra_006.webp",
      "assets/images/extra_007.webp",
      "assets/images/extra_008.webp",
      "assets/images/extra_009.webp",
      "assets/images/extra_010.webp",
      "assets/images/extra_011.webp",
      "assets/images/extra_012.webp",
      "assets/images/extra_013.webp",
      "assets/images/extra_014.webp",
      "assets/images/extra_015.webp",
      "assets/images/extra_016.webp",
      "assets/images/extra_017.webp",
      "assets/images/extra_018.webp",
      "assets/images/extra_019.webp",
      "assets/images/extra_020.webp",
      "assets/images/extra_021.webp",
      "assets/images/extra_022.webp",
      "assets/images/extra_023.webp",
      "assets/images/extra_024.webp",
      "assets/images/extra_025.webp",
      "assets/images/extra_026.webp",
      "assets/images/extra_027.webp",
      "assets/images/extra_028.webp",
      "assets/images/extra_029.webp",
      "assets/images/extra_030.webp",
      "assets/images/extra_031.webp",
      "assets/images/extra_032.webp",
      "assets/images/extra_033.webp",
      "assets/images/extra_034.webp",
      "assets/images/extra_035.webp",
      "assets/images/extra_036.webp",
      "assets/images/extra_037.webp",
      "assets/images/extra_038.webp",
      "assets/images/extra_039.webp",
      "assets/images/extra_040.webp",
      "assets/images/extra_041.webp",
      "assets/images/extra_042.webp",
      "assets/images/extra_043.webp"
    ],
    "previews": [
      "assets/images/extra_preview_001.webp",
      "assets/images/extra_preview_002.webp",
      "assets/images/extra_preview_003.webp",
      "assets/images/extra_preview_004.webp",
      "assets/images/extra_preview_005.webp",
      "assets/images/extra_preview_006.webp",
      "assets/images/extra_preview_007.webp",
      "assets/images/extra_preview_008.webp",
      "assets/images/extra_preview_009.webp",
      "assets/images/extra_preview_010.webp",
      "assets/images/extra_preview_011.webp",
      "assets/images/extra_preview_012.webp",
      "assets/images/extra_preview_013.webp",
      "assets/images/extra_preview_014.webp",
      "assets/images/extra_preview_015.webp",
      "assets/images/extra_preview_016.webp",
      "assets/images/extra_preview_017.webp",
      "assets/images/extra_preview_018.webp",
      "assets/images/extra_preview_019.webp",
      "assets/images/extra_preview_020.webp",
      "assets/images/extra_preview_021.webp",
      "assets/images/extra_preview_022.webp",
      "assets/images/extra_preview_023.webp",
      "assets/images/extra_preview_024.webp",
      "assets/images/extra_preview_025.webp",
      "assets/images/extra_preview_026.webp",
      "assets/images/extra_preview_027.webp",
      "assets/images/extra_preview_028.webp",
      "assets/images/extra_preview_029.webp",
      "assets/images/extra_preview_030.webp",
      "assets/images/extra_preview_031.webp",
      "assets/images/extra_preview_032.webp",
      "assets/images/extra_preview_033.webp",
      "assets/images/extra_preview_034.webp",
      "assets/images/extra_preview_035.webp",
      "assets/images/extra_preview_036.webp",
      "assets/images/extra_preview_037.webp",
      "assets/images/extra_preview_038.webp",
      "assets/images/extra_preview_039.webp",
      "assets/images/extra_preview_040.webp",
      "assets/images/extra_preview_041.webp",
      "assets/images/extra_preview_042.webp",
      "assets/images/extra_preview_043.webp"
    ],
    "source": "50_補足資料_第14回_管理デプロイ系ツール_講義用補足資料_完成版.pdf"
  },
  "mapping": [
    [
      1
    ],
    [
      2
    ],
    [
      3
    ],
    [
      4
    ],
    [
      5
    ],
    [
      6
    ],
    [
      7
    ],
    [
      8
    ],
    [
      9
    ],
    [
      10
    ],
    [
      11
    ],
    [
      12
    ],
    [
      13
    ],
    [
      14
    ],
    [
      15
    ],
    [
      16
    ],
    [
      17
    ],
    [
      18
    ],
    [
      19
    ],
    [
      21
    ],
    [
      21
    ],
    [
      22
    ]
  ],
  "related": [
    [
      2,
      3
    ],
    [],
    [],
    [],
    [],
    [
      4
    ],
    [
      5,
      6,
      7,
      8
    ],
    [
      9,
      10,
      11,
      12
    ],
    [
      13,
      14,
      15,
      16,
      17
    ],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [
      28,
      29,
      30,
      31,
      32,
      34,
      35,
      37,
      38
    ],
    [
      33,
      36
    ],
    [],
    [],
    [],
    [
      39,
      40,
      41,
      42,
      43
    ]
  ],
  "relatedEvidence": [
    {
      "supplement": 2,
      "lecture": [
        1
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 3,
      "lecture": [
        1
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 4,
      "lecture": [
        6
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 5,
      "lecture": [
        7
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 6,
      "lecture": [
        7
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 7,
      "lecture": [
        7
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 8,
      "lecture": [
        7
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 9,
      "lecture": [
        8
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 10,
      "lecture": [
        8
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 11,
      "lecture": [
        8
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 12,
      "lecture": [
        8
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 13,
      "lecture": [
        9
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 14,
      "lecture": [
        9
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 15,
      "lecture": [
        9
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 16,
      "lecture": [
        9
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 17,
      "lecture": [
        9
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 28,
      "lecture": [
        17
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 29,
      "lecture": [
        17
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 30,
      "lecture": [
        17
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 31,
      "lecture": [
        17
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 32,
      "lecture": [
        17
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 33,
      "lecture": [
        18
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 34,
      "lecture": [
        17
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 35,
      "lecture": [
        17
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 36,
      "lecture": [
        18
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 37,
      "lecture": [
        17
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 38,
      "lecture": [
        17
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 39,
      "lecture": [
        22
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 40,
      "lecture": [
        22
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 41,
      "lecture": [
        22
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 42,
      "lecture": [
        22
      ],
      "basis": "原資料の本編スライド番号"
    },
    {
      "supplement": 43,
      "lecture": [
        22
      ],
      "basis": "原資料の本編スライド番号"
    }
  ]
};

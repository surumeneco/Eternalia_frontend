import { type BaseData, type BaseManageDetail, type BaseManageInfo, type BasePublicDetail, type BasePublicInfo } from "../common/types";

/**
 * 設定クラス
 * @property Category : カテゴリ
 * @property Name : 設定名
 */
export class Tip {
  public Category: string = "";
  public Name: string = "";
}

/**
 * 設定情報インターフェース
 * @property Tags : タグ配列
 */
interface TipInfo extends Tip {
  Tags: string[];
}

/**
 * 設定詳細インターフェース
 * @property OverView : 概要
 * @property Descriptions : 項目リスト
 * @property Relates : 関連設定リスト
 */
interface TipDetail extends TipInfo {
  OverView: string;
  Descriptions: TipDescription[];
  Relates: Tip[];
}

/**
 * 設定項目クラス
 * @property Name : 項目名
 * @property Text : テキスト
 */
export class TipDescription {
  public Name: string = "";
  public Text: string = "";
}

/**
 * 設定データクラス
 * @property Category : カテゴリ
 * @property Name : 設定名
 * @property Tags : タグ配列
 * @property OverView : 概要
 * @property Descriptions : 項目リスト
 * @property Relates : 関連設定リスト
 * @property PublicationState : 公開状況 (trueで公開, falseで非公開)
 * @property PublicationDateTime : 公開日時
 * @property UpdateDateTime : 更新日時
 * @property InsertDateTime : 作成日時
 */
export class TipData implements BaseData, TipDetail {
  public Category: string = "";
  public Name: string = "";
  public Tags: string[] = [];
  public OverView: string = "";
  public Descriptions: TipDescription[] = [];
  public Relates: Tip[] = [];

  public PublicationState: boolean = true;
  public PublicationDateTime: string = "";
  public UpdateDateTime: string = "";
  public InsertDateTime: string = "";
}

/**
 * 公開設定情報クラス
 * @property Category : カテゴリ
 * @property Name : 設定名
 * @property Tags : タグ配列
 * @property PublicationDateTime : 公開日時
 */
export class TipPublicInfo implements BasePublicInfo, TipInfo {
  public Category: string = "";
  public Name: string = "";
  public Tags: string[] = [];

  public PublicationDateTime: string = "";
  public UpdateDateTime: string = "";
}

/**
 * 公開設定詳細クラス
 * @property Category : カテゴリ
 * @property Name : 設定名
 * @property Tags : タグ配列
 * @property OverView : 概要
 * @property Descriptions : 項目リスト
 * @property Relates : 関連設定リスト
 * @property PublicationDateTime : 公開日時
 * @property UpdateDateTime : 更新日時
 */
export class TipPublicDetail implements BasePublicDetail, TipDetail {
  public Category: string = "";
  public Name: string = "";
  public Tags: string[] = [];
  public OverView: string = "";
  public Descriptions: TipDescription[] = [];
  public Relates: Tip[] = [];

  public PublicationDateTime: string = "";
  public UpdateDateTime: string = "";
}

/**
 * 設定管理情報クラス
 * @property Category : カテゴリ
 * @property Name : 設定名
 * @property Tags : タグ配列
 * @property PublicationState : 公開状況 (trueで公開, falseで非公開)
 * @property PublicationDateTime : 公開日時
 * @property UpdateDateTime : 更新日時
 * @property InsertDateTime : 作成日時
 */
export class TipManageInfo implements BaseManageInfo, TipInfo {
  public Category: string = "";
  public Name: string = "";
  public Tags: string[] = [];

  public PublicationState: boolean = true;
  public PublicationDateTime: string = "";
  public UpdateDateTime: string = "";
  public InsertDateTime: string = "";
}

/**
 * 設定管理詳細クラス
 * @property Category : カテゴリ
 * @property Name : 設定名
 * @property Tags : タグ配列
 * @property Descriptions : 項目リスト
 * @property Relates : 関連設定リスト
 * @property PublicationState : 公開状況 (trueで公開, falseで非公開)
 * @property PublicationDateTime : 公開日時
 * @property UpdateDateTime : 更新日時
 * @property InsertDateTime : 作成日時
 */
export class TipManageDetail implements BaseManageDetail, TipDetail {
  public Category: string = "";
  public Name: string = "";
  public Tags: string[] = [];
  public Descriptions: TipDescription[] = [];
  public Relates: Tip[] = [];

  public PublicationState: boolean = true;
  public PublicationDateTime: string = "";
  public UpdateDateTime: string = "";
  public InsertDateTime: string = "";
}

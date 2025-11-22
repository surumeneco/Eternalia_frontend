import { type BaseData, type BaseManageDetail, type BaseManageInfo, type BasePublicDetail, type BasePublicInfo } from "../common/types";
import type { TipDescription } from "./tip";

/**
 * カテゴリ情報クラス
 * @property Name : カテゴリ名
 * @property TipsNum : 設定数
 */
interface CategoryInfo {
  Name: string;
  TipsNum: number;
}

/**
 * カテゴリ管理クラス
 * @property Name : カテゴリ名
 * @property DisplayNum : 表示番号
 */
interface CategoryManage {
  Name: string;
  DisplayNum: number;
}

/**
 * カテゴリ詳細クラス
 * @property Presets : プリセット項目リスト
 */
interface CategoryDetail extends CategoryManage {
  Presets: TipDescription[];
}

/**
 * カテゴリ最終更新情報クラス
 * @property Name : 設定名
 * @property PublicationDateTime : 公開日時
 */
export class CategoryLatestInfo implements BasePublicInfo {
  public Name: string = "";
  public PublicationDateTime: string = "";
}

/**
 * カテゴリデータクラス
 * @property Name : カテゴリ名
 * @property TipsNum : 設定数
 * @property DisplayNum : 表示番号
 * @property Presets : プリセット項目リスト
 * @property PublicationState : 公開状況 (trueで公開, falseで非公開)
 * @property PublicationDateTime : 公開日時
 * @property UpdateDateTime : 更新日時
 * @property InsertDateTime : 作成日時
 */
export class CategoryData implements CategoryInfo, CategoryDetail, BaseData {
  public Name: string = "";
  public TipsNum: number = 0;
  public DisplayNum: number = 0;
  public Presets: TipDescription[] = [];

  public PublicationState: boolean = true;
  public PublicationDateTime: string = "";
  public UpdateDateTime: string = "";
  public InsertDateTime: string = "";
}

/**
 * 公開カテゴリ情報クラス
 * @property Name : カテゴリ名
 * @property TipsNum : 設定数
 * @property LatestTip : 最終更新情報
 */
export class CategoryPublicInfo implements CategoryInfo {
  public Name: string = "";
  public TipsNum: number = 0;
  public LatestTip: CategoryLatestInfo[] = [];
}

/**
 * カテゴリ管理情報クラス
 * @property Name : カテゴリ名
 * @property TipsNum : 設定数
 * @property PublicationState : 公開状況 (trueで公開, falseで非公開)
 * @property PublicationDateTime : 公開日時
 * @property UpdateDateTime : 更新日時
 * @property InsertDateTime : 作成日時
 */
export class CategoryManageInfo implements BaseManageInfo, CategoryManage {
  public Name: string = "";
  public DisplayNum: number = 0;

  public PublicationState: boolean = true;
  public PublicationDateTime: string = "";
  public UpdateDateTime: string = "";
  public InsertDateTime: string = "";
}

/**
 * カテゴリ管理詳細クラス
 * @property Name : カテゴリ名
 * @property TipsNum : 設定数
 * @property DisplayNum : 表示番号
 * @property Presets : プリセット項目リスト
 * @property PublicationState : 公開状況 (trueで公開, falseで非公開)
 * @property PublicationDateTime : 公開日時
 * @property UpdateDateTime : 更新日時
 * @property InsertDateTime : 作成日時
 */
export class CategoryManageDetail implements BaseManageDetail, CategoryDetail {
  public Name: string = "";
  public DisplayNum: number = 0;
  public Presets: TipDescription[] = [];

  public PublicationState: boolean = true;
  public PublicationDateTime: string = "";
  public UpdateDateTime: string = "";
  public InsertDateTime: string = "";
}

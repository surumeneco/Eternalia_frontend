/**
 * データインターフェース
 * @property PublicationState : 公開状況 (trueで公開, falseで非公開)
 * @property PublicationDateTime : 公開日時
 * @property UpdateDateTime : 更新日時
 * @property InsertDateTime : 作成日時
 */
export interface BaseData {
  PublicationState: boolean;
  PublicationDateTime: string;
  UpdateDateTime: string;
  InsertDateTime: string;
}

/**
 * 公開情報インターフェース
 * @property PublicationDateTime : 公開日時
 */
export interface BasePublicInfo {
  PublicationDateTime: string;
}

/**
 * 公開詳細インターフェース
 * @property PublicationDateTime : 公開日時
 * @property UpdateDateTime : 更新日時
 */
export interface BasePublicDetail {
  PublicationDateTime: string;
  UpdateDateTime: string;
}

/**
 * 管理情報インターフェース
 * @property PublicationState : 公開状況 (trueで公開, falseで非公開)
 * @property PublicationDateTime : 公開日時
 * @property UpdateDateTime : 更新日時
 * @property InsertDateTime : 作成日時
 */
export interface BaseManageInfo {
  PublicationState: boolean;
  PublicationDateTime: string;
  UpdateDateTime: string;
  InsertDateTime: string;
}

/**
 * 管理詳細インターフェース
 * @property PublicationState : 公開状況 (trueで公開, falseで非公開)
 * @property PublicationDateTime : 公開日時
 * @property UpdateDateTime : 更新日時
 * @property InsertDateTime : 作成日時
 */
export interface BaseManageDetail {
  PublicationState: boolean;
  PublicationDateTime: string;
  UpdateDateTime: string;
  InsertDateTime: string;
}

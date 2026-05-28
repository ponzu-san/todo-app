'use client';

import { useRef } from 'react';
import { Provider } from 'react-redux';
import { makeStore, AppStore } from './store';

/**
 * StoreProvider: Redux storeをNext.jsアプリに提供するコンポーネント
 *
 * Next.js 13以降のApp Routerでは、サーバーコンポーネントがデフォルトです
 * Reduxはクライアント側の状態管理なので、'use client'ディレクティブが必要です
 */
export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  /**
   * useRefを使用してstoreの参照を保持します
   * これにより、再レンダリング時にstoreが再作成されるのを防ぎます
   */
  const storeRef = useRef<AppStore>();

  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  /**
   * React-ReduxのProviderコンポーネントでラップします
   * これにより、子コンポーネントでRedux storeにアクセスできるようになります
   */
  return <Provider store={storeRef.current}>{children}</Provider>;
}

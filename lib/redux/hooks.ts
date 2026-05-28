import { useDispatch, useSelector, useStore } from 'react-redux';
import type { AppDispatch, AppStore, RootState } from './store';

/**
 * 型付きhooksを作成します
 * これにより、TypeScriptの型推論が効いて、開発体験が向上します
 */

/**
 * useAppDispatch: 型付きのdispatch hook
 * actionsをdispatchする際に型チェックが働きます
 */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

/**
 * useAppSelector: 型付きのselector hook
 * stateから値を取得する際に型チェックが働きます
 */
export const useAppSelector = useSelector.withTypes<RootState>();

/**
 * useAppStore: 型付きのstore hook
 */
export const useAppStore = useStore.withTypes<AppStore>();

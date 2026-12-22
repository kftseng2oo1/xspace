# 星鏈發射模擬

可重複使用火箭的 3D 任務模擬：起飛、最大動壓、級間分離、第一節海上平台回收、第二節入軌並部署 Starlink。

- 線上版：https://kftseng2oo1.github.io/xspace/
- 飛行軌跡由程式數值積分算出，參數取自 Falcon 9 公開或推估數據，屬近似值
- 可調整衛星數、回收燃料、最大動壓油門
- 支援離線使用；更新檔案時請把 `sw.js` 的 `CACHE` 版本號加一

非 SpaceX 官方作品。3D 引擎為 three.js r147（MIT，見 `three-LICENSE.txt`）。

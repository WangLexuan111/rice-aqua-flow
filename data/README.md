# 数据说明

本目录提供一套可直接运行的分析表。`meta.json` 明确标记其为教学示范数据；所有 CSV 行的 `data_status` 均为 `assumption`。这些量级不是任何单一试验站的观测记录，不能用于真实区域外推。

真实项目替换数据时，请保留字段结构，逐行填写 `data_status` 与 `note`，并把 `meta.json` 的 `dataset_status` 改为适合项目实际的状态。字段定义、边界、公式与质控规则见 `skills/rice-aqua-flow/references/schema-and-methods.md`。

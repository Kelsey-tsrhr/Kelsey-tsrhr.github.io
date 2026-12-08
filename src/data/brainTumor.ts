// Shared copy keeps both pages aligned in Chinese and English.
export const brainTumorPublication = {
  title: "Multi-Scale Progressive Fusion Network for Brain Tumor MRI Classification",
  author: "Yuhan Pan",
  pdfUrl: "/papers/brain-tumor-mspfnet.pdf",
  codeUrl: "https://github.com/Kelsey-tsrhr/brain-tumor-mri-classification",
};

export const brainTumorParagraphs = [
  {
    "zh": "这是我在 2026 年 8–10 月开展的独立研究项目，针对胶质瘤、脑膜瘤、垂体瘤和无肿瘤四类脑部 MRI 图像，研究如何结合整体解剖结构与局部病灶细节进行分类。我完成了模型实现、实验设计、结果分析及论文撰写，并于 12 月开展后续优化与复现归档。",
    "en": "I conducted this independent research project from August to October 2026, studying four-class brain MRI classification: glioma, meningioma, pituitary tumor, and no tumor. I developed the model, designed experiments, analyzed results, and authored the paper, followed by further optimization and reproducibility archiving in December."
  },
  {
    "zh": "我使用 Python、PyTorch 和 Torchvision 构建多尺度分类流程，将同一图像缩放至 56 × 56、112 × 112 和 224 × 224 像素，通过共享的 ViT-B/16 编码器提取特征。跨尺度特征聚合将粗尺度信息逐步传递至细尺度，渐进式分类头分别监督各阶段的预测，并结合排序损失研究不同阶段的分类表现。",
    "en": "I built a multi-scale classification pipeline in Python, PyTorch, and Torchvision, passing the same image at 56 × 56, 112 × 112, and 224 × 224 pixels through a shared ViT-B/16 encoder. Cross-scale feature aggregation passes coarse features into finer stages, while progressive classification heads supervise each stage. I also investigated a ranking loss to study predictions across stages."
  },
  {
    "zh": "论文报告结果：在 7,200 张 MRI 图像组成的四分类数据集上，训练、验证和测试集分别为 4,480、1,120 和 1,600 张图像。论文使用三个分类头的平均 logits 进行预测，报告 98.84% 验证准确率和 95.00% 测试准确率；同表单尺度 ViT 的测试准确率为 94.64%。",
    "en": "Paper-reported results: the four-class dataset contains 7,200 MRI images, split into 4,480 training, 1,120 validation, and 1,600 test images. Predictions use the mean logits of the three classification heads. The paper reports 98.84% validation accuracy and 95.00% test accuracy, compared with 94.64% test accuracy for the single-scale ViT in the same table."
  },
  {
    "zh": "后续实验：从已训练的模型权重出发，经过六轮低学习率继续训练，最终融合头取得 99.20% 验证准确率、95.19% 测试准确率和 95.09% 测试 Macro-F1。该实验保留原图像级划分，训练、验证和测试集分别含 4,480、1,120 和 1,600 张图像，依据验证集表现选择模型。",
    "en": "Follow-up experiment: starting from a trained checkpoint, six epochs of low-learning-rate continuation training yielded 99.20% validation accuracy, 95.19% test accuracy, and 95.09% test macro-F1 using the final fusion head. This experiment retained the original image-level split of 4,480 training, 1,120 validation, and 1,600 test images, with checkpoint selection based on validation performance."
  },
  {
    "zh": "在另一套按图像像素去重的划分上，我评估了 ResNet-18、单尺度 ViT-B/16、去掉特征融合或排序损失的多尺度变体以及完整模型，共五种配置。通过准确率、Macro-F1、AUC 和混淆矩阵，分析各模块的作用与类别间的误判。两套实验分别记录数据划分与评估规则。",
    "en": "In a separate pixel-deduplicated experiment, I evaluated five configurations: ResNet-18, single-scale ViT-B/16, multi-scale variants without feature fusion or ranking loss, and the full model. I analyzed accuracy, macro-F1, AUC, and confusion matrices to examine component behavior and class-level errors, documenting the split and evaluation rules separately for each protocol."
  },
  {
    "zh": "我保存了训练参数、逐轮日志、模型权重、环境版本以及数据划分与文件校验清单，并提供模型推理和结果复核入口，便于追溯和复现实验。技术文档同时记录输出头规则与数据重复检查结果。相关论文《Multi-Scale Progressive Fusion Network for Brain Tumor MRI Classification》已获 DCSSE 2026 录用。",
    "en": "I archived training configurations, epoch logs, model checkpoints, environment versions, and dataset split/hash manifests, with entry points for inference and result verification. The technical documentation records the prediction-head rule and duplicate-image audit alongside the results. The associated paper, “Multi-Scale Progressive Fusion Network for Brain Tumor MRI Classification,” has been accepted at DCSSE 2026."
  }
];

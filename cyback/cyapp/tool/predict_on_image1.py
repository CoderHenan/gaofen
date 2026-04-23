import torch
import torchvision.transforms as transforms
from PIL import Image
from reporter.tool.Models_unet_cbam import UNet_CBAM  # 假设你的模型类定义在your_model_file.py文件中
from collections import OrderedDict
import numpy as np



# 加载模型权重和模型结构
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model = UNet_CBAM()  # 实例化你的模型

# checkpoint = torch.load(r'E:\模型\Swin-Unet\SCUNet++\建筑物识别\unet_建筑物\checkpoint_epoch_31.pth', map_location=device)

# model.load_state_dict(checkpoint['model_state_dict'])  # 加载权重
path = 'C:/Users/Aaron/Desktop/houduan/GF/reporter/tool/checkpoint_epoch_31.pth'

checkpoint = torch.load(path, map_location=device)


# 假设 checkpoint 是你加载的权重字典
new_state_dict = OrderedDict()
for k, v in checkpoint['model_state_dict'].items():
    if k.startswith('module.'):
        new_key = k[7:]  # 移除 'module.' 前缀
        new_state_dict[new_key] = v
    else:
        new_state_dict[k] = v

# 然后用新的 state_dict 加载模型
model.load_state_dict(new_state_dict)

# model.load_state_dict(checkpoint['model_state_dict'])
print(checkpoint.keys())
# model.load_state_dict(torch.load(r'E:\模型\Swin-Unet\SCUNet++\建筑物识别\unet_建筑物\checkpoint_epoch_31.pth', map_location=device))  # 加载权重
model.eval()  # 设置为评估模式
model.to(device)  # 将模型移动到指定的设备上（GPU或CPU）


# 预测函数
def predict_on_image1(image_path):
    # 加载图像
    # image = Image.open(image_path)

    # 预处理图像
    # input_batch = preprocess_image(image_path)

    image_data_transposed = np.transpose(image_path, (2, 1, 0))  # 形状变为 [3, 512, 512]
    image_tensor = torch.from_numpy(image_data_transposed[np.newaxis, ...]).float().to(device)  # 形状变为 [1, 3, 512, 512]

    # 使用模型进行预测
    with torch.no_grad():  # 不需要计算梯度
        # output = model(input_batch)  # 执行预测
        output = model(image_tensor)  # 执行预测

    # 根据你的任务对output进行处理，例如取最大值索引作为类别预测
    # 这里只是一个示例，你可能需要根据你的任务进行不同的处理
    # _, predicted_idx = torch.max(output, 1)
    # predicted_class = predicted_idx.item()  # 假设你的模型输出的是类别概率

    _, cd_preds = torch.max(output, 1)
    cd_preds = cd_preds.data.cpu().numpy()
    cd_preds = cd_preds.squeeze() * 255

    # 增加一个维度来模拟一个批量中的单个图像
    gray_image_batch = cd_preds[np.newaxis, ...]  # 形状变为 (1, 512, 512)

    rgb_image_efficient = np.repeat(gray_image_batch[:, np.newaxis, :, :], 3, axis=1)  # 更高效

    rgb_image_single = rgb_image_efficient[0]  # 移除第一个维度（批量大小维度）
    print(rgb_image_single.shape)  # 应该输出 (3, 512, 512)

    # 如果需要确保通道维度是第一个维度（尽管这不是必须的，但通常RGB图像是（H, W, C）或（C, H, W））
    rgb_image_single_transposed = np.transpose(rgb_image_single, (1, 2, 0))
    print(rgb_image_single_transposed.shape)  # 应该输出 (512, 512, 3)

    # 将图片逆时针旋转90度，抵消顺时针误差
    # rotated_image = np.transpose(rgb_image_single_transposed, (1, 0, 2))[::-1, :, :]

    # 将图片顺时针旋转90度，抵消逆时针误差
    rotated_image = np.transpose(rgb_image_single_transposed, (1, 0, 2))

    # return rgb_image_single_transposed
    return rotated_image


# # 使用示例
# predicted_class = predict_on_image('path_to_your_image.jpg')
# print(f"Predicted class: {predicted_class}")
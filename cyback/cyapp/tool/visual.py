import cv2
import numpy as np
# from reporter.tool.predict_on_image1 import predict_on_image1
from cyapp.tool.predictu2p import pre


def split_and_predict1(image, target_size=512, output_size=(512, 512), step_size=(512, 512)):
    # # 检查 image 参数是否为 NumPy 数组
    # if not isinstance(image, np.ndarray):
    #     raise TypeError("Expected image to be a NumPy array")
    #
    # # # 读取图片
    # # image = cv2.imread(image)
    #
    # h, w, _ = image.shape
    # pad_h = (target_size - h % target_size) % target_size
    # pad_w = (target_size - w % target_size) % target_size
    # image = np.pad(image, ((0, pad_h), (0, pad_w), (0, 0)), mode='constant', constant_values=0)
    # -----------------------------------------------------------

    # 如果 image 是图片的路径，则读取图片
    if isinstance(image, str):
        image = cv2.imread(image)

    # 确保 image 是 NumPy 数组
    if not isinstance(image, np.ndarray):
        raise TypeError("Expected image to be a NumPy array")

    # 将图片转换为RGB格式（如果它不是RGB格式的话）
    if len(image.shape) == 3 and image.shape[2] not in [3, 4]:
        raise ValueError("Input image has an unexpected number of channels")
    if image.shape[2] == 4:  # 如果有Alpha通道，保留它
        image = cv2.cvtColor(image, cv2.COLOR_BGRA2RGBA)
    else:  # 否则，从BGR转换到RGB
        image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

    h, w, _ = image.shape  # 获取图片的高度、宽度和通道数

    # 其余的代码保持不变...
    pad_h = (target_size - h % target_size) % target_size
    pad_w = (target_size - w % target_size) % target_size
    image = np.pad(image, ((0, pad_h), (0, pad_w), (0, 0)), mode='constant', constant_values=0)

    # ---------------------------------------------------------------

    # 获取图片的高度和宽度
    height, width = image.shape[:2]

    # 初始化一个空白的numpy数组来存储预测结果
    predicted_image = np.zeros((height, width, image.shape[2]), dtype=np.uint8)

    # 计算水平和垂直方向上的步长，以及需要预测的块的数量
    num_steps_h = (height // step_size[0]) + (height % step_size[0] > 0)
    num_steps_w = (width // step_size[1]) + (width % step_size[1] > 0)

    # 遍历每个块进行预测
    for i in range(num_steps_h):
        for j in range(num_steps_w):
            # 计算当前块的起始和结束坐标
            start_h = i * step_size[0]
            end_h = min(start_h + step_size[0], height)
            start_w = j * step_size[1]
            end_w = min(start_w + step_size[1], width)

            # 提取当前块
            block = image[start_h:end_h, start_w:end_w, :]

            # 如果块的大小小于输出大小，则可能需要填充（这里为了简单起见省略了填充）

            # 调整块的大小以匹配模型的输入大小（如果需要）
            block = cv2.resize(block, output_size)

            # 使用模型进行预测
            predicted_block = pre(block)
            # predicted_block = predict_on_image1(block)

            # 如果预测结果需要调整大小以匹配原始块的大小（例如，如果是分割掩码），则进行调整
            # predicted_block = cv2.resize(predicted_block, (end_w - start_w, end_h - start_h))

            # 将预测结果放回到原始位置
            predicted_image[start_h:end_h, start_w:end_w, :] = predicted_block

    # 将图片裁剪为原来大小
    cropped_image = predicted_image[:h, :w, :]

    # return predicted_image
    return cropped_image


# # # 使用示例
# # output_image = split_and_predict1('D:/MG/googleimg/201804.png')
# output_image = split_and_predict1('../Picture/2018JPG.jpg')
# cv2.imwrite('../Picture/1111111111111111111111111111new12018building.jpg', output_image)

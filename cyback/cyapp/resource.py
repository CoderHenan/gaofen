from import_export import resources
from .models import prosearch
from import_export.fields import Field


# class UserResource(resources.ModelResource):
#     class Meta:
#         model = User
#
#  # import_id_fields = ['db', 'table', 'column'] # 这里决定了update_or_create，可以避免重复导入
#
#
# class eplegalResource(resources.ModelResource):
#     class Meta:
#         model = eplegal

class prosearchResource(resources.ModelResource):
    id = Field(attribute='fieldname', column_name='编号')
    name = Field(attribute='fieldname', column_name='名称')
    area= Field(attribute='fieldname', column_name='地区')
    type = Field(attribute='fieldname', column_name='类型')
    batch = Field(attribute='fieldname', column_name='公布批次')
    createdAt = Field(attribute='fieldname', column_name='添加时间')
    instatus = Field(attribute='fieldname', column_name='调查状态')
    avatar = Field(attribute='fieldname', column_name='图片预览')
    class Meta:
        model = prosearch

import base64
import pickle

from django.contrib import admin
# from .models import User, tparel, tparellog,  audit,  township, Userlog,searchtownship,prosearch, relics,Post
from .models import User, tparel, tparellog,  audit,  township, searchtownship,prosearch, relics,Post
from import_export.admin import ImportExportModelAdmin
from .resource import prosearchResource

def clean_password(self):
# #   def clean_password(request):
    # 获取密码字段
    pwd = self.cleaned_adat.get('password')
    # str = pwd.encode("utf-8")



    # pickle编码
    data_bytes = pickle.dumps(pwd)
    print(data_bytes)

    # base64编码，pickle编码之后再编码
    data_str = base64.b64encode(data_bytes)
#     # pwd = request.POST.get('password')
    print(data_str)
    # print("666")

    # 先给base64解码
    data_bytes2 = base64.b64decode(data_str)
    print(data_bytes2)

    # 最后给pickle解码,得到的数据是最先输入的数据
    data2 = pickle.loads(data_bytes2)
    print(data2)
    # pwd.encode('hex')
    # str = base64.encodebytes(pwd)
    return data_str

# class loginAdmin(admin.ModelAdmin):
#     list_display = (
#         'username', 'password'
#     )
#
# class UserpermissionAdmin(admin.ModelAdmin):
#     list_display = (
#         'permissionname', 'userid', 'usergroupid'
#
#     )
class UserAdmin(admin.ModelAdmin):
    # list_display = (
    #     'id', 'username', 'password', 'realName', 'idnumber', 'phone', 'mail','province', 'city','district', 'detail_address',
    #     'is_enpriselegperson', 'affilienprise', 'taxpayregisnum','access','avatar','udate')
    list_display = (
        'id', 'username', 'password', 'realName', 'idnumber', 'phone', 'mail', 'detail_address',
       'access','avatar','udate')


class UserlogAdmin(admin.ModelAdmin):
    list_display = (
        'uid', 'udate', 'username', 'password', 'realName', 'idnumber', 'phone', 'mail','province', 'city',
        'district', 'detail_address', 'permission', 'usergroup', 'is_enpriselegperson', 'affilienprise', 'taxpayregisnum',
    'access','avatar')

# class UserverifyAdmin(admin.ModelAdmin):
#     list_display = (
#         'uvid', 'udate', 'username', 'password', 'realName', 'idnumber', 'phone', 'mail','province', 'city',
#         'district', 'detail_address', 'permission', 'usergroup', 'is_enpriselegperson', 'affilienprise', 'taxpayregisnum',
#         'access','avatar',)



class tparelAdmin(admin.ModelAdmin):
    list_display = (
        'id','fillid', 'attribute', 'serialnumber','code','digitalid', 'plan', 'tvariety', 'tquantity', 'tage', 'tyield',
        'ttarea','division_code', 'taddress', 'idnumber','name', 'state', 'tdate','anameone','aremarkone','resultone',
        'anametwo','aremarktwo','avatar',"avatar1",'adateone','adatetwo','lunkuo','center')
    # list_editable = (
    #     'attribute', 'serialnumber','lunkuo','center')


class tparellogAdmin(admin.ModelAdmin):
    list_display = (
        'logid','fillid','attribute', 'serialnumber', 'plan', 'tvariety', 'tquantity', 'tage', 'tyield','ttarea','division_code', 'taddress', 'idnumber','name', 'state','tdate','avatar')



class auditAdmin(admin.ModelAdmin):
    list_display = (
        'auditid','fillid','attribute', 'serialnumber', 'code', 'digitalid', 'plan', 'tvariety', 'tquantity', 'tage', 'tyield',
        'ttarea', 'division_code', 'taddress', 'idnumber', 'name', 'state','anameone','aremarkone','resultone',
        'adateone','anametwo','aremarktwo','adatetwo','avatar','avatar1','lunkuo','anamethree','adatethree')
    # list_editable = (
    #     'attribute','avatar1')


# class varietyAdmin(admin.ModelAdmin):
#     list_display = ('vid', 'tvariety', 'vquantity', 'vyield', 'varea')
#     list_editable = ('tvariety', 'vquantity', 'vyield', 'varea')
#
#
# class digitalAdmin(admin.ModelAdmin):
#     list_display = ('id', 'ddate')


class townshipAdmin(admin.ModelAdmin):
    list_display = (
        'id', 'village', 'town')

# class accountAdmin(admin.ModelAdmin):
#     list_display = (
#         'id',  'oldpassword','password',  'renewpassword')
class searchtownshipAdmin(admin.ModelAdmin):
    list_display = (
        'id', 'villagename', 'villagecode')

class processAdmin(ImportExportModelAdmin):
    resource_class=prosearchResource
    list_display = (
        'sur_id','sur_name', 'sur_area','sur_type','sur_batch','sur_instatus','sur_createdAt','sur_avatar')
# yang --------------------------------
from .models import MapImage
@admin.register(relics)
class relics(admin.ModelAdmin):
    list_display = ['id', 'date']

@admin.register(MapImage)
class MapImage(admin.ModelAdmin):
    list_display = ['id']

class PostAdmin(admin.ModelAdmin):
    list_display = ('title', 'content','username','created_at')



# Userverify
# Register your models here.
admin.site.register(User, UserAdmin)
# admin.site.register(tparel, tparelAdmin)
# admin.site.register(variety, varietyAdmin)
# admin.site.register(tparellog, tparellogAdmin)
# admin.site.register(Userlog, UserlogAdmin)
# admin.site.register(township, townshipAdmin)
# admin.site.register(audit, auditAdmin)
# admin.site.register(account, accountAdmin)
# admin.site.register(Userverify, UserverifyAdmin)

# admin.site.register(searchtownship, searchtownshipAdmin)

admin.site.register(prosearch, processAdmin)


admin.site.register(Post, PostAdmin)

admin.site.site_header = '黄河文化资源后台数据管理'
admin.site.site_title = '黄河文化资源后台数据管理'
admin.site.index_title = '黄河文化资源后台数据管理'

# 密码加密if len(str) != 0:

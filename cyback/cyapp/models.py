import base64
import os

import pickle
import uuid
from datetime import timezone, datetime
from fileinput import filename

from django.db import models
from django.db.models import Max
from django.http import request
from multiselectfield import MultiSelectField
# from django.contrib.gis.db import models as gis_models
# from django.db.models import Manager as GeoManager
import hashlib
import uuid
from django.core.validators import RegexValidator
from django.core.exceptions import ValidationError
# Create your models here.

# 社区村委详细地址
# 不用用户看到不同的内容根据授权的

# 用户信息表
#from cyback.settings import MEDIA_ROOT

permission_choices = (
    ('查看个人权证信息', '查看个人权证信息'),
    ('搜索个人权证信息', '搜索个人权证信息'),
    ('添加茶田', '添加茶田'),
    ('搜索茶田', '搜索茶田'),
    ('修改茶田信息', '修改茶田信息'),
    ('查看系统日志', '查看系统日志'),
    ('添加用户', '添加用户'),
    ('删除用户', '删除用户'),
    ('搜索用户', '搜索用户'),
    ('修改用户信息', '修改用户信息'),
    ('数据展示', '数据展示'),
    ('审核权证', '审核权证'),
)
usergroup_choices = (('茶田权属人组', '茶田权属人组'), ('家庭种植户组', '家庭种植户组'), ('承包种植户组', '承包种植户组'), ('种植合作社组', '种植合作社组'),
                     ('种植企业组', '种植企业组'), ('收储经纪人组', '收储经纪人组'), ('全产业企业组', '全产业企业组'), ('经营商户组', '经营商户组'),
                     ('村委管理员组', '村委管理员组'), ('乡镇管理员', '乡镇管理员'), ('交易中心（如有）管理员组', '交易中心（如有）管理员组'), ('金融机构组', '金融机构组'))


# Corporate_choices = (('是', '是'), ('否', '否'))
#  密码修改表
class account(models.Model):
    id = models.AutoField(primary_key=True)
    oldpassword = models.CharField(max_length=50, verbose_name='旧密码', default='0')
    password = models.CharField(max_length=50, verbose_name='新密码', null=True, blank=True, default='0')
    renewpassword = models.CharField(max_length=50, verbose_name='确认密码', null=True, blank=True, default='0')

    # def save(self, *args, **kwargs):
    #     md5 = hashlib.md5()
    #     md5.update(self.oldpassword.encode())
    #     md5.update(self.password.encode())
    #     md5.update(self.renewpassword.encode())
    #     self.oldpassword = md5.hexdigest()
    #     self.password = md5.hexdigest()
    #     self.renewpassword = md5.hexdigest()
    #     super(account, self).save(*args, **kwargs)

    class Meta:
        verbose_name_plural = '密码修改表'


access_choices = (("0", '管理员'), ("1", '普通用户'))


# 用户基本信息
# def RsaCrypto():
#     pass


def IDValidator(value):
    #身份证号码验证
     wi = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2]
     ti = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2']
     sum = 0
    #身份证第十八位多是X，输入时将小写x转换为大写X
     value = value.upper()
     if len(value) != 18:
         return ValueError('请输入18位身份证号码,您只输入了%s位' % len(value))

     for i in range(17):
         sum += int(value[i]) * wi[i]
     if ti[sum%11] != value[17]:
         return ValueError('请输入正确的身份证号码')

def useradd():
    username = User.objects.values("username")
    print(username)

class User(models.Model):
    id = models.AutoField(primary_key=True)
    username = models.CharField(verbose_name='用户名', max_length=50,unique=True)
    realName = models.CharField(verbose_name='真实姓名', max_length=4,validators=[RegexValidator(r"^[\u4E00-\u9FA5]+$","请输入正确的中文姓名")])
    password = models.CharField(verbose_name='登录密码', max_length=10000)
    idnumber = models.CharField(verbose_name='身份证号', max_length=18,unique=True,validators=[RegexValidator(r"(^[1-9]\d{5}(18|19|([23]\d))\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{3}[0-9X]$)","请输入正确的身份证号"),])
    phone = models.CharField(verbose_name='联系电话', max_length=11,unique=True, validators=[RegexValidator(r"^1[3-9][0-9]{9}$",'请输入正确的手机号'),])
    mail = models.EmailField(verbose_name='电子邮箱', max_length=30,null=True,blank=True)
    # province = models.CharField(verbose_name='省/直辖市', max_length=50, null=True, blank=True)
    # city = models.CharField(verbose_name='市', max_length=50, null=True, blank=True)
    # district = models.CharField(verbose_name='县/区', max_length=50, null=True, blank=True)
    detail_address = models.CharField(verbose_name='详细地址', max_length=50, null=True, blank=True)
    # permission = MultiSelectField(choices=permission_choices, verbose_name='用户权限', null=True, blank=True,max_length=50)
    # usergroup = MultiSelectField(choices=usergroup_choices, verbose_name='用户类型', null=True, blank=True,max_length=50)
    # is_enpriselegperson = models.BooleanField(verbose_name='是否企业法人')
    # affilienprise = models.CharField(verbose_name='所属企业', max_length=100, help_text='若没有所属企业则填无')
    # taxpayregisnum = models.CharField(verbose_name='纳税人识别号', max_length=20, help_text='若没有纳税人识别号则填写身份证号码')
    access = models.CharField(verbose_name='用户类别', choices=access_choices, max_length=12)
    avatar = models.ImageField(verbose_name='头像')
    # status = models.IntegerField(verbose_name='审核状态', default='0')
    udate = models.DateTimeField(verbose_name='添加时间',auto_now_add=True, null=True, blank=True)

    def save(self, *args, **kwargs):
        global idarr
        id = User.objects.values("id")
        idlist = list(id)
        print(idlist)
        idarr = []

        for i in range(0, len(idlist)):
           idarr.append(eval(str(idlist[i]).split(': ')[1].split('}')[0]))
        if self.pk in idarr:
            data_bytes2 = base64.b64decode(self.password)
            data2 = pickle.loads(data_bytes2)
            data_bytes = pickle.dumps(data2)
            password1 = base64.b64encode(data_bytes)
            self.password = str(password1, 'utf-8')
            super(User, self).save(*args, **kwargs)
        else:
            bytes = pickle.dumps(self.password)
            # bse64编码，pickle编码之后再编码
            password1 = base64.b64encode(bytes)
            self.password = str(password1,'utf-8')
            super(User, self).save(*args, **kwargs)


    class Meta:
        verbose_name_plural = '用户基本信息'


# 用户调整记录表

class Userlog(models.Model):
    uid = models.AutoField(primary_key=True)
    # name = models.CharField(verbose_name='用户名', max_length=50, null=True, blank=True)
    username = models.CharField(verbose_name='用户名', max_length=50, null=True, blank=True)
    realName = models.CharField(verbose_name='真实姓名', max_length=50, null=True, blank=True)
    password = models.CharField(verbose_name='登录密码', max_length=50, null=True, blank=True)
    idnumber = models.CharField(verbose_name='身份证号', max_length=18, null=True, blank=True)
    phone = models.CharField(verbose_name='联系电话', max_length=11, null=True, blank=True)
    mail = models.CharField(verbose_name='e-mail', max_length=20, null=True, blank=True)
    province = models.CharField(verbose_name='省/直辖市', max_length=50, null=True, blank=True)
    city = models.CharField(verbose_name='市', max_length=50, null=True, blank=True)
    district = models.CharField(verbose_name='县/区', max_length=50, null=True, blank=True)
    detail_address = models.CharField(verbose_name='详细地址', max_length=50, null=True, blank=True)
    permission = MultiSelectField(choices=permission_choices, verbose_name='用户权限', null=True, blank=True,max_length=50)
    usergroup = MultiSelectField(choices=usergroup_choices, verbose_name='用户类型', null=True,
                                 blank=True)
    is_enpriselegperson = models.BooleanField(verbose_name='是否企业法人')
    affilienprise = models.CharField(verbose_name='所属企业', max_length=100, null=True, blank=True)
    taxpayregisnum = models.CharField(verbose_name='纳税人识别号', max_length=20, null=True, blank=True)

    access = models.CharField(verbose_name='用户类别', choices=access_choices, max_length=12)
    avatar = models.ImageField(verbose_name='头像', null=True, blank=True)
    udate = models.DateTimeField(auto_now_add=True, null=True, blank=True)

    class Meta:
        verbose_name_plural = '用户调整记录表'


# 用户审核信息表
class Userverify(models.Model):
    uvid = models.AutoField(primary_key=True)
    # name = models.CharField(verbose_name='用户名', max_length=50, null=True, blank=True)
    username = models.CharField(verbose_name='用户名', max_length=50, null=True, blank=True)
    realName = models.CharField(verbose_name='真实姓名', max_length=50, null=True, blank=True)
    password = models.CharField(verbose_name='登录密码', max_length=50, null=True, blank=True)
    idnumber = models.CharField(verbose_name='身份证号', max_length=18, null=True, blank=True)
    phone = models.CharField(verbose_name='联系电话', max_length=11, null=True, blank=True)
    mail = models.CharField(verbose_name='e-mail', max_length=20, null=True, blank=True)
    province = models.CharField(verbose_name='省/直辖市', max_length=50, null=True, blank=True)
    city = models.CharField(verbose_name='市', max_length=50, null=True, blank=True)
    district = models.CharField(verbose_name='县/区', max_length=50, null=True, blank=True)
    detail_address = models.CharField(verbose_name='详细地址', max_length=50, null=True, blank=True)
    permission = MultiSelectField(choices=permission_choices, verbose_name='用户权限', null=True, blank=True)
    usergroup = MultiSelectField(choices=usergroup_choices, verbose_name='用户类型', null=True,
                                 blank=True)
    is_enpriselegperson = models.BooleanField(verbose_name='是否企业法人')
    affilienprise = models.CharField(verbose_name='所属企业', max_length=100, null=True, blank=True)
    taxpayregisnum = models.CharField(verbose_name='纳税人识别号', max_length=20, null=True, blank=True)
    # status = models.IntegerField(verbose_name='审核状态', default='0')
    access = models.CharField(verbose_name='用户类别', choices=access_choices, max_length=12)
    avatar = models.ImageField(verbose_name='头像', null=True, blank=True)
    udate = models.DateTimeField(auto_now_add=True, null=True, blank=True)

    class Meta:
        verbose_name_plural = '用户审核信息表'


class AutoIncrementFields(models.Model):
    """
    provide a unique ID for all models of code sign
    """
    id = models.AutoField(primary_key=True)

    def __str__(self):
        return str(self.id)


# tstatus_choices = (('已调查已颁证', '已调查已颁证'), ('未调查已颁证','未调查已颁证'), ('已调查未颁证', '已调查未颁证'),('未调查未颁证','未调查未颁证'))
attribute_choices = (('H', '农户所有'), ('G', '国有'), ('J', '集体所有'))

# 茶田管理表
plan_choices = (('添加茶田', '添加茶田'), ('增加面积', '增加面积'), ('减少面积', '减少面积'), ('重新种茶', '重新种茶'), ('不再种茶', '不再种茶'))


# def upload_to(instance, fielname):
#     return '/'.join([MEDIA_ROOT, instance.username, filename])
# def upload_path_handler():
#     now_time = datetime.now().strftime('%Y-%m-%d')
#     return "users/{time}".format(time=now_time)
# def upload_path_handler():
#
#     now_time = datetime.now().strftime('%Y-%m-%d')
#     return "attachments/{time}/{username}".format(time=now_time,username=username)

class tparel(models.Model):
    id = models.AutoField(primary_key=True)
    fillid = models.CharField(verbose_name='填报ID', max_length=20, default='')
    attribute = models.CharField(verbose_name='权属性质', max_length=8, choices=attribute_choices, null=True, blank=True)
    serialnumber = models.CharField(verbose_name='茶田序号', max_length=8, null=True, blank=True)
    code = models.CharField(verbose_name='地块编码', max_length=21, null=True, blank=True)
    digitalid = models.CharField(verbose_name='数字资产ID', max_length=26, default='')
    # tstatus = models.CharField(verbose_name='确权状态', max_length=12, choices=tstatus_choices, null=True, blank=True)
    plan = models.CharField(verbose_name='调整规划', max_length=10, choices=plan_choices)
    tvariety = models.CharField(verbose_name='茶树品种', max_length=64, null=True, blank=True)
    tquantity = models.IntegerField(verbose_name='品种数量（珠）', default='0')
    tage = models.IntegerField(verbose_name='品种树龄（年）', null=True, blank=True)
    tyield = models.IntegerField(verbose_name='品种亩产（斤）', default='0')
    # tarea = models.IntegerField(verbose_name='种植面积（平方米）', default='0')
    ttarea = models.DecimalField(verbose_name='茶田面积（平方米 ）', max_digits=10,decimal_places=2)
    division_code = models.CharField(verbose_name='社区村委', max_length=50, null=True, blank=True)
    taddress = models.CharField(max_length=255, verbose_name=' 茶田详细地址', null=True, blank=True)
    name = models.CharField(verbose_name='填报人', max_length=30, null=True, blank=True)
    # idmumber = models.CharField(verbose_name="身份证号", max_length=18, null=True, blank=True)
    idnumber = models.CharField(verbose_name='身份证号', max_length=18, null=True, blank=True)
    state = models.IntegerField(verbose_name='茶田状态', default='0')
    tdate = models.DateTimeField(auto_now=True, null=True, blank=True, verbose_name='添加时间')
    anameone = models.CharField(verbose_name='种植管理审核人', max_length=30, null=True, blank=True)
    aremarkone = models.TextField(verbose_name='种植管理审核意见', max_length=200, null=True, blank=True)
    resultone = models.IntegerField(verbose_name='种植管理审核结果', default='1')
    adateone = models.DateTimeField(verbose_name='种植管理审核时间',auto_now=True)

    anametwo = models.CharField(verbose_name='确权管理审核人', max_length=30, null=True, blank=True)
    aremarktwo = models.TextField(verbose_name='确权管理审核意见', max_length=200, null=True, blank=True)
    # resulttwo = models.IntegerField(verbose_name='确权管理审核结果', default='1')
    adatetwo = models.DateTimeField(verbose_name='确权管理审核时间',auto_now=True)
    ifupload = models.IntegerField(verbose_name='是否上传凭证', default='0')
    avatar = models.FileField(verbose_name='附件预览', max_length=200)
    avatar1 = models.FileField(max_length=200, default='')
    lunkuo = models.CharField(verbose_name='轮廓', max_length=40000, null=True, blank=True)
    center = models.CharField(verbose_name='中心点',max_length=40000,null=True,blank=True)

    class Meta:
        verbose_name_plural = '茶田管理表'

    def lunkuo111(self):
        if len(str(self.avatar))>1:
            return '{}......'.format(str(self.avatar)[0:1])
        else:
            return str(self.avatar)
    lunkuo111.allow_tags = True
    # def save(self, *args, **kwargs):
    #     """
    #         customize primary key like exp-1, exp-2...
    #         :param args:
    #         :param kwargs:
    #         :return:
    #         """
    #     _ = AutoIncrementFields.objects.create()
    #     self.fillid = 'F36'+ str(_.id).zfill(8)
    #     return super(tparel, self).save(*args, **kwargs)


class tparelAutoIncrementFields(models.Model):
    """
    provide a unique ID for all models of code sign
    """
    id = models.AutoField(primary_key=True)

    def __str__(self):
        return str(self.id)


# 第一层时间文件夹
# 下面是users。zsls 具体文件夹


# 茶田调整记录表
class tparellog(models.Model):
    logid = models.CharField(verbose_name='调整记录ID', editable=False, max_length=20, primary_key=True)
    fillid = models.CharField(verbose_name='填报ID', max_length=20)
    attribute = models.CharField(verbose_name='权属性质', max_length=8, choices=attribute_choices, null=True, blank=True)
    serialnumber = models.CharField(verbose_name='茶田序号', max_length=8, null=True, blank=True)
    code = models.CharField(verbose_name='地块编码', max_length=21, null=True, blank=True)
    digitalid = models.CharField(verbose_name='数字资产ID', max_length=26, default='')

    plan = models.CharField(verbose_name='调整规划', max_length=10, choices=plan_choices, null=True, blank=True)
    tvariety = models.CharField(verbose_name='茶树品种', max_length=64, null=True, blank=True)
    tquantity = models.IntegerField(verbose_name='品种数量（珠）', default='0')
    tage = models.IntegerField(verbose_name='品种树龄（年）', null=True, blank=True)
    tyield = models.IntegerField(verbose_name='品种亩产（斤）', null=True, blank=True)
    # tarea = models.IntegerField(verbose_name='种植面积（平方米 ）', null=True, blank=True)
    ttarea = models.DecimalField(verbose_name='茶田面积（平方米 ）', max_digits=10,decimal_places=2)
    division_code = models.CharField(verbose_name='社区村委', max_length=50, null=True, blank=True)
    taddress = models.CharField(max_length=255, verbose_name=' 茶田详细地址', null=True, blank=True)
    name = models.CharField(verbose_name='填报人', max_length=30, null=True, blank=True)
    idnumber = models.CharField(verbose_name='身份证号', max_length=18, null=True, blank=True)
    # idmumber = models.CharField(verbose_name="身份证号", max_length=18, null=True, blank=True)
    state = models.IntegerField(verbose_name='茶田状态', default='0')
    tdate = models.DateTimeField(auto_now_add=True, null=True, blank=True,verbose_name='茶田调整时间')
    anameone = models.CharField(verbose_name='种植管理审核人', max_length=30, null=True, blank=True)
    aremarkone = models.TextField(verbose_name='种植管理审核意见', max_length=200, null=True, blank=True)
    adateone = models.DateTimeField(auto_now_add=True, null=True, blank=True, verbose_name='种植管理审核时间')
    anametwo = models.CharField(verbose_name='确权管理审核人', max_length=30, null=True, blank=True)
    aremarktwo = models.TextField(verbose_name='确权管理审核意见', max_length=200, null=True, blank=True)
    adatetwo = models.DateTimeField(auto_now_add=True, null=True, blank=True, verbose_name='确权管理审核时间')
    ifupload = models.IntegerField(verbose_name='是否上传凭证', default='0')
    avatar = models.FileField(verbose_name='附件预览', max_length=200,default='')
    avatar1 = models.FileField(max_length=200, default='')
    lunkuo = models.CharField(verbose_name='轮廓', max_length=40000, null=True, blank=True)

    class Meta:
        verbose_name_plural = '茶田调整记录表'

    def save(self, *args, **kwargs):
        """
            customize primary key like exp-1, exp-2...
            :param args:
            :param kwargs:
            :return:
            """
        _ = tparelAutoIncrementFields.objects.create()
        self.logid = 'L36' + str(_.id).zfill(8)
        return super(tparellog, self).save(*args, **kwargs)


class auditAutoIncrementFields(models.Model):
    """
    provide a unique ID for all models of code sign
    """
    id = models.AutoField(primary_key=True)

    def __str__(self):
        return str(self.id)


# 茶田调整审核表
class audit(models.Model):
    auditid = models.CharField(verbose_name='审核记录ID', editable=False, max_length=20, primary_key=True)
    fillid = models.CharField(verbose_name='填报ID', max_length=20)
    attribute = models.CharField(verbose_name='权属性质', max_length=8, choices=attribute_choices, null=True, blank=True)
    serialnumber = models.CharField(verbose_name='茶田序号', max_length=8, null=True, blank=True)
    code = models.CharField(verbose_name='地块编码', max_length=21, null=True, blank=True)
    digitalid = models.CharField(verbose_name='数字资产ID', max_length=26, null=True, blank=True)

    plan = models.CharField(verbose_name='调整规划', max_length=10, choices=plan_choices, null=True, blank=True)
    tvariety = models.CharField(verbose_name='茶树品种', max_length=64, null=True, blank=True)
    tquantity = models.IntegerField(verbose_name='品种数量（珠）', null=True, blank=True)
    tage = models.IntegerField(verbose_name='品种树龄（年）', null=True, blank=True)
    tyield = models.IntegerField(verbose_name='品种亩产（斤）', null=True, blank=True)
    # tarea = models.IntegerField(verbose_name='种植面积（平方米 ）', null=True, blank=True)
    ttarea = models.DecimalField(verbose_name='茶田面积（平方米 ）', max_digits=10,decimal_places=2)
    division_code = models.CharField(verbose_name='社区村委', max_length=50, null=True, blank=True)
    taddress = models.CharField(max_length=255, verbose_name=' 详细地址', null=True, blank=True)
    name = models.CharField(verbose_name='填报人', max_length=30, null=True, blank=True)
    # idmumber = models.CharField(verbose_name="身份证号", max_length=18, null=True, blank=True)
    idnumber = models.CharField(verbose_name='身份证号', max_length=18, null=True, blank=True)
    state = models.IntegerField(verbose_name='茶田状态', default='0')
    tdate = models.DateTimeField(auto_now_add=True, null=True, blank=True, verbose_name='填报时间')

    anameone = models.CharField(verbose_name='种植管理审核人', max_length=30, null=True, blank=True)
    aremarkone = models.TextField(verbose_name='种植管理审核意见', max_length=200, null=True, blank=True)
    resultone = models.IntegerField(verbose_name='种植管理审核结果', default='1')
    adateone = models.DateTimeField(verbose_name='种植管理审核时间',auto_now=True)

    anametwo = models.CharField(verbose_name='确权管理审核人', max_length=30, null=True, blank=True)
    aremarktwo = models.TextField(verbose_name='确权管理审核意见', max_length=200, null=True, blank=True)
    adatetwo = models.DateTimeField(verbose_name='确权管理审核时间',auto_now=True)

    anamethree = models.CharField(verbose_name='外业审核人', max_length=30, null=True, blank=True)
    adatethree = models.DateTimeField(verbose_name='外业审核时间',auto_now=True)

    avatar = models.FileField(max_length=100, blank=True, null=True, verbose_name='上传附件')
    avatar1 = models.FileField(max_length=200, default='')
    ifupload = models.IntegerField(verbose_name='是否上传凭证', default='0')
    lunkuo = models.CharField(verbose_name='轮廓', max_length=40000, null=True, blank=True)

    class Meta:
        verbose_name_plural = '茶田调整审核表'

    def save(self, *args, **kwargs):
        """
        customize primary key like exp-1, exp-2...
        :param args:
        :param kwargs:
        :return:
        """
        _ = auditAutoIncrementFields.objects.create()
        self.auditid = 'A36'+ str(_.id).zfill(8)
        return super(audit, self).save(*args, **kwargs)


# 品种信息表
class variety(models.Model):
    vid = models.AutoField(primary_key=True)
    tvariety = models.CharField(verbose_name='品种名称', max_length=100, null=True, blank=True)
    vquantity = models.IntegerField(verbose_name='品种数量（株）', default=0, null=True, blank=True)
    vyield = models.IntegerField(verbose_name='品种亩产（斤）', null=True, blank=True, default=0)
    varea = models.IntegerField(verbose_name='种植面积（平方米 ）', null=True, blank=True, default=0)

    class Meta:
        verbose_name_plural = '品种信息表'

    def __str__(self):
        return self.tvariety


# 乡镇分类表
class township(models.Model):
    id = models.AutoField(primary_key=True)
    village = models.CharField(verbose_name='村委会(居委会)', max_length=128, null=True, blank=True)
    town = models.CharField(verbose_name='乡(镇)', max_length=128, null=True, blank=True)

    class Meta:
        verbose_name_plural = '乡镇分类表'


# 行政区划码搜索表
class searchtownship(models.Model):
    id = models.AutoField(primary_key=True)
    villagename = models.CharField(verbose_name='村委会(居委会)', max_length=128, null=True, blank=True)
    villagecode = models.CharField(verbose_name='行政区划码', max_length=128, null=True, blank=True)

    class Meta:
        verbose_name_plural = '行政区划码搜索表'

#调查进度管理表
sur_instatus_choices = (("0", '待办'), ("1", '完成'))
class prosearch(models.Model):
    sur_id = models.AutoField(primary_key=True)
    sur_name = models.CharField(verbose_name='名称', max_length=128, null=True, blank=True)
    sur_area = models.CharField(verbose_name='地区', max_length=128, null=True, blank=True)
    #picture = models.CharField(verbose_name='图片预览', max_length=128, null=True, blank=True)
    sur_type = models.CharField(verbose_name='类型', max_length=128, null=True, blank=True)
    sur_batch = models.CharField(verbose_name='公布批次', max_length=128, null=True, blank=True)
    sur_createdAt = models.DateField(verbose_name='添加时间', auto_now_add=False, null=True, blank=True)
    # 使用IntegerField存储状态，0代表待办，1代表完成
    # sur_instatus = models.IntegerField(verbose_name='调查状态', null=True, blank=True)
    sur_instatus  = models.CharField(verbose_name='调查状态', choices=sur_instatus_choices, max_length=12,null=True, blank=True)
    sur_avatar = models.FileField(verbose_name='图片预览', null=True, blank=True)
    def save(self, *args, **kwargs):
        if not self.sur_id:
            self.sur_id = self.pk
        if self.sur_name:
            # 获取当前日期
            today = datetime.today()
            # 格式化日期为 YYYYMMDD
            date_string = today.strftime("%Y%m%d")
            # 构建新的目录路径，包含日期
            directory = os.path.join('rs_images', date_string, self.sur_name)
            self.sur_avatar.field.upload_to = directory

        super(prosearch, self).save(*args, **kwargs)
    class Meta:
        verbose_name = '调查进度管理表'
        verbose_name_plural = verbose_name



# yangk  20241218-------------------------------------------------------
from PIL import Image
from django.conf import settings
class Test(models.Model):
    latitude = models.FloatField(max_length=30)
    longitude = models.FloatField(max_length=30)
    title = models.CharField(max_length=30)

    class Meta:
        verbose_name = '经纬度'
        verbose_name_plural = verbose_name

class relics(models.Model):
    name = models.CharField(max_length=30)
    epoch = models.CharField(max_length=30)
    address = models.CharField(max_length=30)
    batch = models.IntegerField()
    date = models.DateField()
    latitude = models.FloatField(max_length=30)
    longitude = models.FloatField(max_length=30)
    polygon = models.JSONField()


    class Meta:
        verbose_name = '文化遗产'
        verbose_name_plural = verbose_name

class MapImage(models.Model):
    title = models.CharField(max_length=100)
    image = models.ImageField(upload_to='map_images/')
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = '街景图'
        verbose_name_plural = verbose_name

    # 重写save方法，在上传图片的同时创建该图片的缩略图在thumbnails文件夹用于展示
    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)  # 调用父类的save方法

        if self.image:
            # 打开原始图片
            img = Image.open(self.image.path)

            # 设置缩略图宽度
            thumbnail_width = 206  # 你可以根据需要调整这个值

            # 计算等比例缩放后的高度
            width_percent = (thumbnail_width / float(img.size[0]))
            thumbnail_height = int((float(img.size[1]) * float(width_percent)))

            # 生成缩略图
            img.thumbnail((thumbnail_width, thumbnail_height), Image.Resampling.LANCZOS)

            # 生成缩略图的文件名
            thumb_name, thumb_extension = os.path.splitext(self.image.name)
            thumb_extension = thumb_extension.lower()
            thumb_filename = f'{thumb_name}{thumb_extension}'

            # 如果thumbnails文件夹不存在，创建它
            thumbnails_dir = os.path.join(settings.MEDIA_ROOT, 'map_images', 'thumbnails')
            if not os.path.exists(thumbnails_dir):
                os.makedirs(thumbnails_dir)

            # 保存缩略图
            thumb_path = os.path.join(thumbnails_dir, os.path.basename(thumb_filename))
            img.save(thumb_path)


class Post(models.Model):
    title = models.CharField(max_length=100)
    content = models.TextField()
    username = models.CharField(max_length=50)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

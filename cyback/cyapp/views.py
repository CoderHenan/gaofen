import base64
import pickle
import json
import os
from base64 import b64encode
# from datetime import datetime, timedelta
from wsgiref import headers
from datetime import date, time
import datetime
from django.conf import settings
from django.contrib.auth import logout
from django.contrib.sites import requests

from django.http import HttpResponse, request, JsonResponse, Http404
from django.db.models import Avg, Max, Min, Count, Sum, Q, Subquery, OuterRef  # 引入函数
import hashlib
from django.db.models import Count, Case, When, IntegerField
from django.shortcuts import render, redirect

# from utils.uploads import getNewName

from django.conf import settings
from cyback.settings import BASE_DIR, MEDIA_ROOT
# from cyback831.settings import BASE_DIR, MEDIA_ROOT
from . import models
# from .models import audit, tparel, User, variety, tparellog, township, Userlog, account, prosearch, Userverify, \
#     searchtownship, relics,Post
from .models import audit, tparel, User, variety, tparellog, township,  account, prosearch, Userverify, \
    searchtownship, relics,Post
import random
import time
import numpy as np

# from userapp.models import User


# base64方法加密、解密
class CookieSecret(object):
    @staticmethod
    def dumps(data):
        data_bytes = pickle.dumps(data)
        base64_bytes = base64.b64encode(data_bytes)  # 返回的是字节类型
        return base64_bytes.decode()  # 解码成字符串

    @staticmethod
    def loads(data):
        base64_bytes = base64.b64decode(data)
        obj = pickle.loads(base64_bytes)
        return obj


def getrate_random():
    list1 = []
    for i in range(4):
        yan = random.randint(0, 9)
        list1.append(yan)
    return str(list1)


g = getrate_random()
a = str(g[1]) + str(g[4]) + str(g[7]) + str(g[10])
print(a)


def add_user_image(request):
    return render(request, 'users/add_user_image.html')


# 品种信息表求和
def SumtparelData(request):
    username = request.session.get('username')
    idnumber = User.objects.filter(username=username).values("idnumber")
    idnumber_list = list(idnumber)
    c1 = str(idnumber_list).split(':')[1].split('}')[0]
    c2 = eval(c1)
    access = User.objects.filter(username=username).values("access")
    access_list = list(access)
    a1 = str(access_list).split(':')[1].split('}')[0]
    a2 = eval(a1)
    if a2 == "1":
        res = models.tparel.objects.filter(state=3, idnumber=c2).values('tvariety').annotate(
            vquantity=Sum("tquantity"),
            vyield=Sum("tyield")
            , varea=Sum("ttarea"))

    else:
        res = models.tparel.objects.filter(state=3).values('tvariety').annotate(
            vquantity=Sum("tquantity"),
            vyield=Sum("tyield")
            , varea=Sum("ttarea"))

    print(res)

    ress = list(res)
    data = {
        'content': ress
    }

    sumtparels_json = json.dumps(data, ensure_ascii=False, default=str)
    return HttpResponse(sumtparels_json, content_type="application/json")


def TSumdigitalData1(request):
    # if (tparel.state ==0) :
    username = request.session.get('username')
    idnumber = User.objects.filter(username=username).values("idnumber")
    idnumber_list = list(idnumber)
    c1 = str(idnumber_list).split(':')[1].split('}')[0]
    c2 = eval(c1)
    access = User.objects.filter(username=username).values("access")
    access_list = list(access)
    a1 = str(access_list).split(':')[1].split('}')[0]
    a2 = eval(a1)
    d1 = {'a': 'some value', 'b': [1, 2, 3]}

    print(d1)
    # print("rfdffere666666666")
    if a2 == "1":
        res = models.tparel.objects.filter((Q(state=0) | Q(state=1) | Q(state=5)), idnumber=c2).aggregate(
            # digitalid=digitalid,
            Tquantity=Count("serialnumber", distinct=True)
            , Tdvariety=Count("tvariety", distinct=True),
            Tdquantity=Sum("tquantity"), Tdyield=Sum("tyield"), Tddarea=Sum("ttarea"))
    else:
        res = models.tparel.objects.filter((Q(state=0) | Q(state=1) | Q(state=5))).aggregate(

            Tquantity=Count("serialnumber", distinct=True)
            , Tdvariety=Count("tvariety", distinct=True),
            Tdquantity=Sum("tquantity"), Tdyield=Sum("tyield")
            , Tddarea=Sum("ttarea"))

    print("res:")
    print(res)

    data = {'content': [res]}
    print("data:")
    print(data)
    ress_json = json.dumps(data, ensure_ascii=False, default=str)
    print("ress_json:")
    print(ress_json)
    return HttpResponse(ress_json, content_type="application/json")


def USumdigitalData(request):
    global arr1


    username = request.session.get('username')
    serialnumber = request.session.get('serialnumber')
    idnumber = User.objects.filter(username=username).values("idnumber")
    idnumber_list = list(idnumber)
    c1 = str(idnumber_list).split(':')[1].split('}')[0]
    c2 = eval(c1)
    access = User.objects.filter(username=username).values("access")
    access_list = list(access)
    a1 = str(access_list).split(':')[1].split('}')[0]
    a2 = eval(a1)
    if a2 == "1":
        res = models.tparel.objects.filter(state=3, idnumber=c2).aggregate(
            Uquantity=Count("serialnumber", distinct=True)
            , Udvariety=Count("tvariety", distinct=True),
            Udquantity=Sum("tquantity"),
            Udyield=Sum("tyield")
            , Uddarea=Sum("ttarea"))
    else:
        res = models.tparel.objects.filter(state=3).aggregate(
            Uquantity=Count("serialnumber", distinct=True)
            , Udvariety=Count("tvariety", distinct=True),
            Udquantity=Sum("tquantity"),
            Udyield=Sum("tyield")
            , Uddarea=Sum("ttarea"))

    print("res:")
    print(res)

    # 读取#读取#读取#读取#读取#读取#读取#读取#读取#读取#读取#读取
    times = tparel.objects.filter(state=1, idnumber=c2).values('adateone')
    timeslist = list(times)
    print(timeslist)
    idarr = []
    for i in range(0, len(timeslist)):
        time1 = str(timeslist[i]).split(': ')[1].split('}')[0]
        idarr.append(time1)
        for i in range(0, len(idarr)):
            if idarr[i - 1] > idarr[i]:
                arr1 = idarr[i - 1]
            else:
                arr1 = idarr[i]
        arr2 = eval(arr1)
        digitalids = tparel.objects.filter(adateone=arr2).values('digitalid')
        digitalilist = str(digitalids).split(':')[1].split('}')[0]
        digitalid = eval(digitalilist)
        res.update(digitalid=digitalid)
    else:
        print("11111")

    # print(u)
    # 读取#读取#读取#读取#读取#读取#读取#读取#读取#读取#读取#读取#读取#读取#读取#读取#读取#读取#读取#读取
    # uudate = (datetime.now() + timedelta(hours=-8))

    data = {'content': [res]}
    print("data:")
    print(data)
    ress_json = json.dumps(data, ensure_ascii=False, default=str)
    print("ress_json:")
    print(ress_json)
    return HttpResponse(ress_json, content_type="application/json")


# 表variety
# 表variety读取
def VarietyData(request):
    varietys = variety.objects.values()
    varietys_list = list(varietys)
    data = {
        'content': varietys_list
    }
    varietys_json = json.dumps(data, ensure_ascii=False, default=str)
    return HttpResponse(varietys_json, content_type="application/json")


# 表variety添加
def VarietyaddData(request):
    if (request.method == 'POST'):
        print("the POST method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        # print(int(json_result['resolution']))
        variety.objects.create(
            vvariety=json_result['vvariety'],
            vquantity=json_result['vquantity'],
            vyield=json_result['vyield'],
            varea=json_result['varea'], )

        return HttpResponse(json_result, content_type="添加成功")


# 表variety删除
def VarietydeleteData(request):
    if (request.method == 'GET'):
        print("the DELETE method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        id = json_result['id']
        print("id是多少啊？")
        print(id)
        variety.objects.filter(id=id).delete()
        json_test = {'state': 1, 'content': ''};
        print(json.dumps(json_test));
        return HttpResponse(json.dumps(json_test, ensure_ascii=False), content_type="application/json")


# 表variety修改
def VarietyupdateData(request):
    if (request.method == 'PUT'):
        postBody = request.body
        json_result = json.loads(postBody)
        id = json_result['id']
        variety.objects.filter(id=id).update(
            vvariety=json_result['vvariety'],
            vquantity=json_result['vquantity'],
            vyield=json_result['vyield'],
            varea=json_result['varea'],

        )
        json_test = {'state': 1, 'content': ''};
        print(json.dumps(json_test));
        return HttpResponse(json.dumps(json_test, ensure_ascii=False), content_type="application/json")


# 表variety查询
def VarietyqueryData(request):
    if (request.method == 'POST'):
        print("the POST method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        id = json_result['id']
        varietyquery = variety.objects.filter(id=id).values('id', 'vvariety', 'vquantity', 'vyield', 'varea')
        varietyquery_list = list(varietyquery)
        data = {
            'content': varietyquery_list
        }
        varietyquery_json = json.dumps(data, ensure_ascii=False)
        print("varietyquery_json:")
        print(varietyquery_json)
        return HttpResponse(varietyquery_json, content_type="application/json")


def currentUser1Data(request):
    username = request.session.get('username')
    res = User.objects.filter(username=username).values('username','realName', 'idnumber', 'access', 'avatar')
    print("0099999999999000000")
    print(res)
    ress = list(res)
    print("ress[0]")
    print(ress)
    print(ress[0])

    res1 = {
        "success": "true",
        "data": ress[0]
    }

    print(res1)
    students_json = json.dumps(res1, ensure_ascii=False)
    print(students_json)
    return HttpResponse(students_json, content_type="application/json")


def login1Data(request):
    print("111111111111")

    params = json.loads(request.body)
    username = params.get('username')

    # 输出前端传递参数
    password = params.get('password')
    mail = params.get('mail')
    idnumber = params.get('idnumber')
    logintype = params.get('type')

    bytes = pickle.dumps(password)
    print(bytes)
    # bse64编码，pickle编码之后再编码
    password1 = base64.b64encode(bytes)
    password = str(password1, 'utf-8')
    print("输出用户名：")
    print(username)
    print("登录密码是什么东西呢")
    print(password)
    print("登录密码是什么东西呢")
    # print(autologin)
    print(logintype)
    # 2021 11 23
    print("输出cookie")
    print(request.COOKIES)
    request.session['username'] = username
    request.session['mail'] = mail
    request.session['idnumber'] = idnumber
    User.objects.get(username=username, password=password)
    # 获取权限，根据权限字段是否包含添加删除修改，上面条件和这行条件成立
    # 返回的是admin，否则返回user
    res1 = User.objects.filter(username=username).values("access")
    res_list = list(res1)
    ress = str(res_list).split(':')[1].split('}')[0]
    ress1 = eval(ress)
    if ress1 == "0":
        res = {
            "data":
                {
                    "status": "ok",
                    "type": "account",
                    "currentAuthority": "admin",
                },
            "access": "admin"
        }
    else:
        res = {
            "data":
                {
                    "status": "ok",
                    "type": "account",
                    "currentAuthority": "user",
                },
            "access": "user"
        }
    students_json = json.dumps(res, ensure_ascii=False)
    return HttpResponse(students_json, content_type="application/json")


def logout1Data(request):
    print("123214242")
    res = {
        "data": {

        },
        "access": '',
        "success": "true"
    }

    students_json = json.dumps(res, ensure_ascii=False)
    return HttpResponse(students_json, content_type="application/json")


def PasswordgetData(request):
    username = request.session.get('username')
    passwords = User.objects.filter(username=username).values('password')
    passwords_list = list(passwords)
    a1 = str(passwords_list).split(':')[1].split('}')[0]
    data_bytes2 = base64.b64decode(a1)
    data2 = pickle.loads(data_bytes2)
    # print("passwords_list是什么东西")
    # print(passwords_list)
    # print(data2)
    #
    # print("passwords_list是什么东西")
    data = {
        'content': data2
    }
    passwords_json = json.dumps(data, ensure_ascii=False)
    return HttpResponse(passwords_json, content_type="application/json")


# 表user读取
def UsergetData(request):
    username = request.session.get('username')
    # print("行不行")
    # print(username)
    # print("行不行")
    userget = User.objects.filter(username=username).values()
    userget_list = list(userget)
    data = {
        'content': userget_list
    }
    print("user111111111111111111111111",data )
    userget_json = json.dumps(data, ensure_ascii=False, default=str)
    return HttpResponse(userget_json, content_type="application/json")


# user修改
def UserupdateData(request):
    if (request.method == 'PUT'):
        postBody = request.body
        json_result = json.loads(postBody)
        id = json_result['id']
        print("UserupdateData11111111111111",id)
        User.objects.filter(id=id).update(
            username=json_result['username'],
            realName=json_result['realName'],
            idnumber=json_result['idnumber'],
            phone=json_result['phone'],
            mail=json_result['mail'],
            # province=json_result['province'],
            # city=json_result['city'],
            # district=json_result['district'],
            detail_address = json_result['detail_address'],
            # is_enpriselegperson=json_result['is_enpriselegperson'],
            # affilienprise=json_result['affilienprise'],
            # taxpayregisnum=json_result['taxpayregisnum'],
            access=json_result['access'],
            # udate=json_result['udate'],
        )

        json_test = {'state': 1, 'content': ''};
        print(json.dumps(json_test));
        return HttpResponse(json.dumps(json_test, ensure_ascii=False), content_type="application/json")


# 表User查询
def UserqueryData(request):
    if (request.method == 'POST'):
        print("the POST method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        username = json_result['username']

        userquery = Userlog.objects.filter(username=username).values('id', 'udate', 'username',
                                                                     'realName', 'password'
                                                                     , 'idnumber', 'phone',
                                                                     'mail', 'province', 'city',
                                                                     'district',
                                                                     # 'permission'
                                                                     # , 'usergroup',
                                                                     'is_enpriselegperson',
                                                                     'affilienprise'
                                                                     , 'taxpayregisnum'
                                                                     )

        userquery_list = list(userquery)
        data = {
            'content': userquery_list
        }
        userquery_json = json.dumps(data, ensure_ascii=False, default=str)
        print("userquery_json:")
        print(userquery_json)
        return HttpResponse(userquery_json, content_type="application/json")


# 表Userlog
# 表Userlog读取
def UserlogData(request):
    username = request.session.get('username')
    userlogs = Userlog.objects.filter(username=username).values()
    userlogs_list = list(userlogs)
    data = {
        'content': userlogs_list
    }
    userlogs_json = json.dumps(data, ensure_ascii=False, default=str)
    return HttpResponse(userlogs_json, content_type="application/json")


# 表Userlog增加
def UserlogaddData(request):
    if (request.method == 'POST'):
        print("the POST method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        # username = request.session.get('username')
        # access = User.objects.filter(username=username).values('access')
        # access_list = list(access)

        Userlog.objects.create(
            username=json_result['username'],
            # password=json_result['password'],
            realName=json_result['realName'],
            idnumber=json_result['idnumber'],
            phone=json_result['phone'],
            mail=json_result['mail'],
            province=json_result['province'],
            city=json_result['city'],
            district=json_result['district'],
            detail_address=json_result['detail_address'],
            # permission=json_result['permission'],
            # usergroup=json_result['usergroup'],
            is_enpriselegperson=json_result['is_enpriselegperson'],
            affilienprise=json_result['affilienprise'],
            taxpayregisnum=json_result['taxpayregisnum'],
            access=int(json_result['access']),
            # udate=json_result['udate'],
        )
        return HttpResponse(json_result, content_type="application/json")


#

# 表Userlog删除
def UserlogdeleteData(request):
    if (request.method == 'DELETE'):
        print("the DELETE method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        uid = json_result['uid']
        print("uid是多少啊？")
        print(uid)
        Userlog.objects.filter(uid=uid).delete()
        json_test = {'state': 1, 'content': ''};
        print(json.dumps(json_test));
        return HttpResponse(json.dumps(json_test, ensure_ascii=False), content_type="application/json")


# 表Userlog修改
def UserlogupdateData(request):
    if (request.method == 'PUT'):
        postBody = request.body
        json_result = json.loads(postBody)
        uid = json_result['uid']
        Userlog.objects.filter(uid=uid).update(
            username=json_result['username'],
            password=json_result['password'],
            realName=json_result['realName'],
            idnumber=json_result['idnumber'],
            phone=json_result['phone'],
            mail=json_result['mail'],
            province=json_result['province'],
            city=json_result['city'],
            district=json_result['district'],
            detail_address=json_result['detail_address'],
            # permission=json_result['permission'],
            # usergroup=json_result['usergroup'],
            is_enpriselegperson=json_result['is_enpriselegperson'],
            affilienprise=json_result['affilienprise'],
            taxpayregisnum=json_result['taxpayregisnum'],
            # udate=json_result['udate'],
        )
        json_test = {'state': 1, 'content': ''};
        print(json.dumps(json_test));
        return HttpResponse(json.dumps(json_test, ensure_ascii=False), content_type="application/json")


# 表Userlog查询
def UserlogqueryData(request):
    if (request.method == 'POST'):
        print("the POST method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        uid = json_result['uid']
        userlogquery = Userlog.objects.filter(uid=uid).values('uid', 'udate', 'username', 'realName', 'password'
                                                              , 'idnumber', 'phone',
                                                              'mail', 'province', 'city', 'district',
                                                              'is_enpriselegperson', 'affilienprise'
                                                              , 'taxpayregisnum'
                                                              )

        userlogquery_list = list(userlogquery)
        data = {
            'content': userlogquery_list
        }
        userlogquery_json = json.dumps(data, ensure_ascii=False, default=str)
        print("userlogquery_json:")
        print(userlogquery_json)
        return HttpResponse(userlogquery_json, content_type="application/json")


# 表Userverify
# 表Userverify读取


def UserverifyData(request):
    Userverifys = Userverify.objects.values()
    Userverifys_list = list(Userverifys)
    data = {
        'content': Userverifys_list
    }
    Userverifys_json = json.dumps(data, ensure_ascii=False, default=str)
    return HttpResponse(Userverifys_json, content_type="application/json")


# 表Userverify增加


def UserverifyaddData(request):
    if (request.method == 'POST'):
        print("the POST method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        Userverify.objects.create(
            username=json_result['username'],
            password=json_result['password'],
            realName=json_result['realName'],
            idnumber=json_result['idnumber'],
            phone=json_result['phone'],
            mail=json_result['mail'],
            province=json_result['province'],
            city=json_result['city'],
            district=json_result['district'],
            detail_address=json_result['detail_address'],
            permission=json_result['permission'],
            usergroup=json_result['usergroup'],
            is_enpriselegperson=json_result['is_enpriselegperson'],
            affilienprise=json_result['affilienprise'],
            taxpayregisnum=json_result['taxpayregisnum'],
            # udate=json_result['udate'],
        )
        return HttpResponse(json_result, content_type="application/json")


# 表Userverify删除


def UserverifydeleteData(request):
    if (request.method == 'DELETE'):
        print("the DELETE method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        uvid = json_result['uvid']
        print("uvid是多少啊？")
        print(uvid)
        Userlog.objects.filter(uvid=uvid).delete()
        json_test = {'state': 1, 'content': ''};
        print(json.dumps(json_test));
        return HttpResponse(json.dumps(json_test, ensure_ascii=False), content_type="application/json")


# 表Userverify修改


def UserverifyupdateData(request):
    if (request.method == 'PUT'):
        postBody = request.body
        json_result = json.loads(postBody)
        uvid = json_result['uvid']
        Userverify.objects.filter(uvid=uvid).update(
            username=json_result['username'],
            password=json_result['password'],
            realName=json_result['realName'],
            idnumber=json_result['idnumber'],
            phone=json_result['phone'],
            mail=json_result['mail'],
            province=json_result['province'],
            city=json_result['city'],
            district=json_result['district'],
            detail_address=json_result['detail_address'],
            permission=json_result['permission'],
            usergroup=json_result['usergroup'],
            is_enpriselegperson=json_result['is_enpriselegperson'],
            affilienprise=json_result['affilienprise'],
            taxpayregisnum=json_result['taxpayregisnum'],
            # udate=json_result['udate'],
        )
        json_test = {'state': 1, 'content': ''};
        print(json.dumps(json_test));
        return HttpResponse(json.dumps(json_test, ensure_ascii=False), content_type="application/json")


# 表Userverify查询


def UserverifyqueryData(request):
    if (request.method == 'POST'):
        print("the POST method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        uvid = json_result['uvid']
        userlogquery = Userverify.objects.filter(uvid=uvid).values('uvid', 'udate', 'username', 'realName', 'password'
                                                                   , 'idnumber', 'phone',
                                                                   'mail', 'province', 'city', 'district', 'permission'
                                                                   , 'usergroup', 'is_enpriselegperson', 'affilienprise'
                                                                   , 'taxpayregisnum'
                                                                   )

        userlogquery_list = list(userlogquery)
        data = {
            'content': userlogquery_list
        }
        userlogquery_json = json.dumps(data, ensure_ascii=False, default=str)
        print("userlogquery_json:")
        print(userlogquery_json)
        return HttpResponse(userlogquery_json, content_type="application/json")


# 表tparel读取
def TparelData(request):
    global tparels, arr1
    username = request.session.get('username')
    idnumber = User.objects.filter(username=username).values("idnumber")
    access = User.objects.filter(username=username).values("access")
    idnumber_list = list(idnumber)
    c1 = str(idnumber_list).split(':')[1].split('}')[0]
    c2 = eval(c1)
    access_list = list(access)
    print(access_list)
    a1 = str(access_list).split(':')[1].split('}')[0]
    a2 = eval(a1)
    # if a2 == "1":
    #     tparels = tparel.objects.filter(state=3, idnumber=c2).values()
    # else:
    #     tparels = tparel.objects.filter(state=3).values()
    if a2 == "1":
        tparels = tparel.objects.filter((Q(state=3) | Q(state=1)), idnumber=c2).values()
    else:
        tparels = tparel.objects.filter(Q(state=3) | Q(state=1)).values()
    # print(tparels)
    # print("tparels是什么东西")
    tparels_list = list(tparels)
    data = {
        'content': tparels_list
    }
    lunkuo1 = 114.30336632333335, 34.81906076166667, 114.30333902, 34.81903807333333, 114.30332724166668, 34.81900416333334, 114.30332179999999, 34.81897481166666, 114.303314615, 34.81894486333333, 114.30330808833332, 34.818912391666665, 114.30330078333333, 34.818878855, 114.30329374333333, 34.818845635, 114.30329209666667, 34.81881144666667, 114.30330201166667, 34.81877747666667, 114.30331806000001, 34.81874503833333, 114.30333979999999, 34.81871288666667, 114.30337319666666, 34.81868737166667, 114.30341403333333, 34.81867562833334, 114.30345714666667, 34.818666875, 114.30350097833335, 34.81865573666666, 114.30354678500001, 34.818647893333335, 114.30359261833334, 34.81864757666666, 114.30363733166665, 34.81865810833334, 114.30367937499999, 34.818670858333334, 114.30371871833334, 34.818690865, 114.303751465, 34.81871731166667, 114.30377457000002, 34.81875041666667, 114.30379013333335, 34.818786495000005, 114.30379759500002, 34.81882293, 114.30379641500001, 34.818860689999994, 114.30378220333333, 34.818897211666666, 114.30376413666666, 34.81893034833333, 114.30373905333333, 34.81895926833333, 114.30370501, 34.81898354166666, 114.30366514166666, 34.81900057833333, 114.30362492833335, 34.819013850000005, 114.303581975, 34.819020155, 114.30353922333333, 34.81901928833334, 114.303497305, 34.819015455, 114.30345823833335, 34.819011589999995, 114.30342411000001, 34.819015951666664, 114.30339338666666, 34.819026720000004, 114.30336051499998, 34.81903537
    # print(lunkuo1)
    # print(type(lunkuo1))
    # print(list(lunkuo1))

    len1 = len(list(lunkuo1))
    # len2 = len(eval(lunkuo2))
    # print(len1)
    # print(list(lunkuo1))
    # print("一维数组是什么")
    # print("12321242424242")
    # print(eval(lunkuo2))
    # print(len2)
    len22 = int(len1 / 2)
    # print(len22)
    lunkuolist = []
    for y in range(0, len22):
        for x in range(0, 2):
            if x == 0:
                lunkuolist.append([])
            lunkuolist[y].append(list(lunkuo1)[x + y * 2])
    # print(lunkuolist)
    # print("二维数组是什么")
    # print(lunkuolist[0])
    # print("222222222")
    # tparel.objects.update(lunkuo=lunkuolist,center=lunkuolist[0])
    # id = tparel.objects.values("id")
    # idlist = list(id)
    # len1 = len(idlist)
    # idarr = []
    # for i in range(0, len1):
    #     id1 = str(idlist[i]).split(': ')[1].split('}')[0]
    #     idarr.append(eval(id1))
    # idmax = idarr[0]
    # for i in range(len(idarr)):
    #     if idarr[i] > idmax:
    #         idmax = idarr[i]
    #     else:
    #         idmax = idmax
    # idmax = idmax+1
    # serialnumber = str(idmax).zfill(8)
    tparels_json = json.dumps(data, ensure_ascii=False, default=str)
    return HttpResponse(tparels_json, content_type="application/json")


def Tparel2Data(request):
    global c1, tparels
    username = request.session.get('username')
    idnumber = User.objects.filter(username=username).values("idnumber")
    idnumber_list = list(idnumber)
    c1 = str(idnumber_list).split(':')[1].split('}')[0]
    c2 = eval(c1)

    access = User.objects.filter(username=username).values("access")
    access_list = list(access)
    a1 = str(access_list).split(':')[1].split('}')[0]
    a2 = eval(a1)
    # 新加的#新加的#新加的#新加的#新加的#新加的#新加的#新加的#新加的#新加的#新加的#新加的#新加的
    tparel.objects.filter(state=4).delete()
    tparel.objects.filter(plan="不再种茶").delete()
    # if a2 == "0":
    #     tparels = tparel.objects.filter(Q(state=1) | Q(state=0)).values()
    #
    # else:
    #     tparels = tparel.objects.filter((Q(state=1) | Q(state=0)), idnumber=c2).values()

    if a2 == "0":
        tparels = tparel.objects.filter(state=0).values()


    else:
        tparels = tparel.objects.filter(state=0, idnumber=c2).values()

    tparels_list = list(tparels)
    data = {
        'content': tparels_list
    }

    tparels_json = json.dumps(data, ensure_ascii=False, default=str)

    return HttpResponse(tparels_json, content_type="application/json")


# 获取地块序号集
def SerialnumberData(request):
    serialnumber1 = audit.objects.filter(plan="不再种茶").values('serialnumber')
    serialnumber1list = list(serialnumber1)
    # print("serialnumber1list有什么值呢")
    # print(serialnumber1list)
    # print("serialnumber1list有什么值呢")
    serialnumbers = audit.objects.filter((Q(state=3) | Q(state=1) | Q(state=0) | Q(state=2)),
                                         (Q(plan="添加茶田") | Q(plan="重新种茶") | Q(plan="增大面积") | Q(plan="减少面积"))).values(
        "serialnumber")
    serialnumberslist = list(serialnumbers)
    # print("serialnumberslist有什么值呢")
    # print(serialnumberslist)
    # print("serialnumberslist有什么值呢")
    serarr = []

    if len(serialnumber1list) == 0:
        for i in range(0, len(serialnumberslist)):
            serarr.append(serialnumberslist[i])
    else:
        for i in range(0, len(serialnumberslist)):
            for j in range(0, len(serialnumber1list)):
                if (serialnumber1list[j] == serialnumberslist[i]):
                    print("111111")
                else:
                    serarr.append(serialnumberslist[i])

    print("serarr有什么值呢")
    print(serarr)
    # print(serarr[0])
    print("serarr有什么值呢")
    data = {
        'content': serarr
    }
    serialnumbers_json = json.dumps(data, ensure_ascii=False)
    return HttpResponse(serialnumbers_json, content_type="application/json")


def MapupdateData(request):
    if (request.method == 'PUT'):
        postBody = request.body
        json_result = json.loads(postBody)
        fillid = json_result['fillid']
        print(fillid)
        json_test = {'state': 1, 'content': ''};
        print(json.dumps(json_test));

        return HttpResponse(json.dumps(json_test, ensure_ascii=False), content_type="application/json")


# 查询
def TparelqueryData(request):
    global tparels, serialnumber, tvariety
    if (request.method == 'POST'):
        print("the POST method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        # serialnumber = ''
        # variety = ''
        # for key,value in json_result.items():
        #     if key == 'serialnumber':
        #         serialnumber = value
        #     if key == 'variety':
        #         variety = value
        # if  serialnumber:
        #     if variety:
        #          tparels = tparel.objects.filter(tvariety__icontains=tvariety,serialnumber__icontains=serialnumber).values('fillid', 'attribute', 'serialnumber',
        #                     'code', 'digitalid', 'plan', 'tvariety','tquantity', 'tage', 'tyield','ttarea', 'division_code','taddress', 'name', 'idnumber', 'state',
        #                    'tdate', 'anameone', 'aremarkone','anametwo', 'aremarktwo','ifupload','lunkuo')
        #     else:
        #         tparels = tparel.objects.filter(serialnumber__icontains=serialnumber).values('fillid', 'attribute',
        #                                                                                      'serialnumber',
        #                                                                                      'code', 'digitalid',
        #                                                                                      'plan', 'tvariety',
        #                                                                                      'tquantity', 'tage',
        #                                                                                      'tyield', 'ttarea',
        #                                                                                      'division_code',
        #                                                                                      'taddress', 'name',
        #                                                                                      'idnumber', 'state',
        #                                                                                      'tdate', 'anameone',
        #                                                                                      'aremarkone', 'anametwo',
        #                                                                                      'aremarktwo', 'ifupload',
        #                                                                                      'lunkuo')
        # else:
        #     if variety:
        #          tparels = tparel.objects.filter(tvariety__icontains=tvariety).values('fillid', 'attribute', 'serialnumber',
        #                     'code', 'digitalid', 'plan', 'tvariety','tquantity', 'tage', 'tyield','ttarea', 'division_code','taddress', 'name', 'idnumber', 'state',
        #                    'tdate', 'anameone', 'aremarkone','anametwo', 'aremarktwo','ifupload','lunkuo')
        # else:
        #     tparels = tparel.objects.all()

        # print("1111111")
        # tvariety = json_result.get('tvariety')
        # print(tvariety)
        # serialnumber = json_result.get('serialnumber')
        # print(serialnumber)
        # print("1111111")
        # if json_result['tvariety']:
        #     serialnumber = json_result['serialnumber']
        # if json_result['serialnumber']:
        #     tvariety = json_result['tvariety']

        search = json_result['search']
        if (search == '集') or (search == '集体') or search == '集体所' or search == '集体所有':
            search = "J"
        if (search == '农') or (search == '农户') or search == '农户所' or search == '农户所有':
            search = "H"
        if (search == '国') or (search == '国有'):
            search = "G"
        # #
        username = request.session.get('username')
        access = User.objects.filter(username=username).values("access")
        access_list = list(access)
        a1 = str(access_list).split(':')[1].split('}')[0]
        a2 = eval(a1)
        print(a1)
        print(a2)
        idnumber = User.objects.filter(username=username).values("idnumber")
        idnumber_list = list(idnumber)
        c1 = str(idnumber_list).split(':')[1].split('}')[0]
        c2 = eval(c1)
        if a2 == "0":
            tparels = tparel.objects.filter(
                Q(tvariety__icontains=search) | Q(serialnumber__icontains=search) | Q(fillid__icontains=search) | Q(
                    attribute__icontains=search)
                | Q(tquantity__icontains=search) | Q(tage__icontains=search) | Q(tyield__icontains=search)
                | Q(ttarea__icontains=search) | Q(tdate__icontains=search)
                ).values('fillid', 'attribute', 'serialnumber',
                         'code', 'digitalid', 'plan', 'tvariety',
                         'tquantity', 'tage', 'tyield', 'ttarea',
                         'division_code', 'taddress', 'name',
                         'idnumber', 'state',
                         'tdate', 'anameone', 'aremarkone',
                         'anametwo', 'aremarktwo', 'ifupload',
                         'lunkuo')
        else:

            tparels = tparel.objects.filter((Q(tvariety__icontains=search) | Q(serialnumber__icontains=search) | Q(
                fillid__icontains=search) | Q(attribute__icontains=search) | Q(tquantity__icontains=search) | Q(
                tage__icontains=search) | Q(tyield__icontains=search) | Q(ttarea__icontains=search) | Q(
                tdate__icontains=search)), idnumber=c2).values('fillid', 'attribute', 'serialnumber',
                                                               'code', 'digitalid', 'plan', 'tvariety',
                                                               'tquantity', 'tage', 'tyield', 'ttarea',
                                                               'division_code', 'taddress', 'name',
                                                               'idnumber', 'state',
                                                               'tdate', 'anameone', 'aremarkone',
                                                               'anametwo', 'aremarktwo', 'ifupload',
                                                               'lunkuo')

        # # if tvariety is None:
        #     if serialnumber:
        #         tparels = tparel.objects.filter(serialnumber__icontains=json_result['serialnumber']).values('fillid', 'attribute',
        #                                                                                         'serialnumber',
        #                                                                                         'code', 'digitalid',
        #                                                                                         'plan', 'tvariety',
        #                                                                                         'tquantity', 'tage',
        #                                                                                         'tyield', 'ttarea',
        #                                                                                         'division_code',
        #                                                                                         'taddress', 'name',
        #                                                                                         'idnumber', 'state',
        #                                                                                         'tdate', 'anameone',
        #                                                                                         'aremarkone',
        #                                                                                         'anametwo',
        #                                                                                         'aremarktwo',
        #                                                                                         'ifupload', 'lunkuo')
        # if serialnumber is None:
        #     if variety:
        #         tparels = tparel.objects.filter(tvariety__icontains=json_result['tvariety'] ).values('fillid', 'attribute', 'serialnumber',
        #                     'code', 'digitalid', 'plan', 'tvariety','tquantity', 'tage', 'tyield','ttarea', 'division_code','taddress', 'name', 'idnumber', 'state',
        #                     'tdate', 'anameone', 'aremarkone','anametwo', 'aremarktwo','ifupload','lunkuo')
        # elif json_result['attribute']:
        #      tparels = tparel.objects.filter(attribute__icontains=json_result['attribute'] ).values('fillid', 'attribute', 'serialnumber',
        #                     'code', 'digitalid', 'plan', 'tvariety','tquantity', 'tage', 'tyield','ttarea', 'division_code','taddress', 'name', 'idnumber', 'state',
        #                     'tdate', 'anameone', 'aremarkone','anametwo', 'aremarktwo','ifupload','lunkuo')

        tparels_list = list(tparels)
        data = {
            'content': tparels_list
        }
        tparels_json = json.dumps(data, ensure_ascii=False, default=str)
        print("tparels_json:")
        print(tparels_json)
        return HttpResponse(tparels_json, content_type="application/json")


def getNewName():
    # 前面是file_type+年月日时分秒
    new_name = time.strftime('%Y%m%d%H%M%S', time.localtime())
    # 最后是5个随机数字
    # Python中的numpy库中的random.randint(a, b, n)表示随机生成n个大于等于a，小于b的整数
    ranlist = np.random.randint(0, 10, 5)
    for i in ranlist:
        new_name += str(i)
    return new_name


def upload_path_handler():
    now_time = datetime.datetime.now().strftime('%Y-%m-%d')
    return "attachments/{time}".format(time=now_time)


def upload_handle(request):
    global file, new_name1, avatarUrl1, username, new_name
    username = request.session.get('username')
    # 获取一个文件管理器对象
    print("file试试试试")
    print(request.headers)
    print(request.FILES)

    print("file试试试试")

    file = request.FILES['avatar']
    print("file11试试试试")
    print(file)
    print("file试试11试试")

    path = os.path.join(settings.MEDIA_ROOT, upload_path_handler())
    if not os.path.exists(path):
        os.mkdir(path)
    path1 = os.path.join(path, username)
    if not os.path.exists(path1):
        os.mkdir(path1)

    file1 = str(file).split('.pdf')[0]
    file2 = str(file).split('.jpg')[0]
    file3 = str(file).split('.png')[0]
    file4 = str(file).split('.zip')[0]
    file5 = str(file).split('.rar')[0]
    file6 = str(file).split('.tiff')[0]
    file11 = str(file).split(file1)[1]
    file22 = str(file).split(file2)[1]
    file33 = str(file).split(file3)[1]
    file44 = str(file).split(file4)[1]
    file55 = str(file).split(file5)[1]
    file66 = str(file).split(file6)[1]

    a1 = "-"
    # 保存文件
    if file11 == ".pdf":
        new_name = username + a1 + getNewName() + file11
    elif file22 == ".jpg":
        new_name = username + a1 + getNewName() + file22
    elif file33 == ".png":
        new_name = username + a1 + getNewName() + file33
    elif file44 == ".zip":
        new_name = username + a1 + getNewName() + file44
    elif file55 == ".rar":
        new_name = username + a1 + getNewName() + file55
    elif file66 == ".tiff":
        new_name = username + a1 + getNewName() + file66
    new_name1 = upload_path_handler() + '/' + username + '/' + new_name

    where = '%s/%s/%s/%s' % (settings.MEDIA_ROOT, upload_path_handler(), username, new_name)
    # 分块保存image
    content = file.chunks()
    with open(where, 'wb') as f:
        for i in content:
            f.write(i)

    scheme = request.scheme  # 获取http协议

    host = request.META['HTTP_HOST']  # 获取域名、端口号
    # print("hostshishenmewanyi")
    #
    # host = "47.93.103.54:8002"
    host = "Teaback.jxszhny.cn"
    # host = "127.0.0.1:9080"
    # print(host)
    # print("hostshishenmewanyi")
    # path=request.path
    a1 = "://"
    avatarUrl = os.path.join(settings.MEDIA_URL, upload_path_handler(), username, new_name)  # 相对路径
    avatarUrl1 = scheme + a1 + host + avatarUrl  # 生成绝对路径

    return HttpResponse("ok")


# 表tparel添加

def TpareladdData(request):
    global file, new_name1, where, avatarUrl1, realName3, idnumber3
    if (request.method == 'POST'):
        print("the POST method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        id = tparel.objects.values("id")
        idlist = list(id)
        len1 = len(idlist)
        idarr = []
        if len1 == 0:
            serialnumber = '00000001'
            fillid = 'F3600000001'
        else:
            for i in range(0, len1):
                id1 = str(idlist[i]).split(': ')[1].split('}')[0]
                idarr.append(eval(id1))
            idmax = idarr[0]
            for i in range(len(idarr)):
                if idarr[i] > idmax:
                    idmax = idarr[i]
                else:
                    idmax = idmax
            idmax = idmax + 1
            serialnumber = str(idmax).zfill(8)
            f = 'F36'
            fillid = f + str(idmax).zfill(8)

        username = request.session.get('username')
        realName1 = User.objects.filter(
            username=username
        ).values("realName")
        idnumber1 = User.objects.filter(
            username=username
        ).values("idnumber")
        realName2 = str(list(realName1)).split(":")[1].split("}")[0]
        idnumber2 = str(list(idnumber1)).split(":")[1].split("}")[0]
        realName3 = eval(realName2)
        idnumber3 = eval(idnumber2)

        tparel.objects.create(
            fillid=fillid,    #填报ID
            attribute=json_result['attribute'], #权属性质
            serialnumber=serialnumber,  #
            plan=json_result['plan'],  #调整规划
            tvariety=json_result['tvariety'],  #茶田品种
            tquantity=int(json_result['tquantity']),  #品种数量（珠）
            tage=int(json_result['tage']),   #品种树龄（年）
            tyield=int(json_result['tyield']),  #品种亩产（斤）
            ttarea=json_result['ttarea'],    #茶田面积（平方米）
            division_code=json_result['division_code'][0] + '/' + json_result['division_code'][1] + '/' +
                          json_result['division_code'][2],   #社区村委
            #
            taddress=json_result['taddress'], #茶田详细地址

            avatar=new_name1,  #附件预览
            avatar1=avatarUrl1,

        )
        audit.objects.create(
            fillid=fillid,
            attribute=json_result['attribute'],
            serialnumber=serialnumber,
            plan=json_result['plan'],
            tvariety=json_result['tvariety'],
            tquantity=int(json_result['tquantity']),
            tage=int(json_result['tage']),
            tyield=int(json_result['tyield']),
            ttarea=json_result['ttarea'],
            division_code=json_result['division_code'][0] + '/' + json_result['division_code'][1] + '/' +
                          json_result['division_code'][2],
            taddress=json_result['taddress'],
            avatar=new_name1,
            avatar1=avatarUrl1,

        ),
        tparel.objects.filter(serialnumber=serialnumber).update(name=realName3, idnumber=idnumber3)
        audit.objects.filter(serialnumber=serialnumber).update(name=realName3, idnumber=idnumber3, state=0)
        return HttpResponse(json_result, content_type="添加成功")


# tparle删除
def TpareldeleteData(request):
    if (request.method == 'DELETE'):
        print("the GET method")
        postBody = request.body
        print(postBody)
        print('是在这里吗')
        json_result = json.loads(postBody)
        print(3333333333)
        print(json_result)
        id = json_result
        print("id是多少啊？")
        #print(id)
        tparel.objects.filter(id=id).delete()
        json_test = {'state': 1, 'content': ''};
        print(json.dumps(json_test));
        return HttpResponse(json.dumps(json_test, ensure_ascii=False), content_type="application/json")


# 修改
def TparelupdateData(request):
    global file, new_name1, where, avatarUrl1, realName3, idnumber3
    if (request.method == 'PUT'):
        postBody = request.body
        json_result = json.loads(postBody)
        fillid = json_result['fillid']
        print("34343434343434343434")
        division_code = json_result['division_code']
        print(division_code)
        print("34343434343434343434")

        # state = json_result['state']
        # if state == 0:
        tparel.objects.filter(fillid=fillid).update(
            # fillid=json_result['fillid'],
            attribute=json_result['attribute'],
            serialnumber=json_result['serialnumber'],
            # digitalid=json_result['digitalid'],
            # code=json_result['code'],
            plan=json_result['plan'],
            tvariety=json_result['tvariety'],
            tquantity=int(json_result['tquantity']),
            tage=int(json_result['tage']),
            tyield=int(json_result['tyield']),
            # tarea=int(json_result['tarea']),
            ttarea=json_result['ttarea'],
            division_code=division_code,

            taddress=json_result['taddress'],
            name=json_result['name'],
            idnumber=json_result['idnumber'],
            avatar=new_name1,
            avatar1=avatarUrl1,

        )
        serialnumber = json_result['serialnumber']

        tparel.objects.filter(serialnumber=serialnumber).update(state=0, resultone=1, code='', digitalid='')

        tparellog.objects.filter(serialnumber=serialnumber).update(state=0, code='')
        # audit.objects.filter(serialnumber)
        tparel.objects.filter(fillid=fillid, serialnumber=serialnumber).update(
            tdate=datetime.datetime.now(), adateone=datetime.datetime.now(), adatetwo=datetime.datetime.now())
        # division_code = json_result['division_code']
        # tparellog.objects.create(
        #     fillid=fillid,
        #     attribute=json_result['attribute'],
        #     serialnumber=serialnumber,
        #     plan=json_result['plan'],
        #     tvariety=json_result['tvariety'],
        #     tquantity=int(json_result['tquantity']),
        #     tage=int(json_result['tage']),
        #     tyield=int(json_result['tyield']),
        #     ttarea=int(json_result['ttarea']),
        #     division_code=division_code,
        #     taddress=json_result['taddress'],
        #     name=json_result['name'],
        #     idnumber=json_result['idnumber'],
        #     avatar=new_name1,
        #     avatar1=avatarUrl1,
        #
        # ),

        json_test = {'state': 1, 'content': ''};
        print(json.dumps(json_test));

        return HttpResponse(json.dumps(json_test, ensure_ascii=False), content_type="application/json")


# 表tparellog
# 表ttparellog读取
def TparellogData(request):
    username = request.session.get('username')
    idnumber = User.objects.filter(username=username).values("idnumber")
    idnumber_list = list(idnumber)
    c1 = str(idnumber_list).split(':')[1].split('}')[0]
    c2 = eval(c1)
    access = User.objects.filter(username=username).values("access")
    access_list = list(access)
    a1 = str(access_list).split(':')[1].split('}')[0]
    a2 = eval(a1)
    if a2 == "1":
        tparellogs = tparellog.objects.filter(idnumber=c2).values()

    else:
        tparellogs = tparellog.objects.values()
    tparellogs_list = list(tparellogs)
    data = {
        'content': tparellogs_list
    }
    tparellogs_json = json.dumps(data, ensure_ascii=False, default=str)
    return HttpResponse(tparellogs_json, content_type="application/json")


# 查询
def TparellogqueryData(request):
    global tparellogs
    if (request.method == 'POST'):
        print("the POST method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        # serialnumber = json_result['serialnumber']
        search = json_result['search']
        print(search)
        # #
        if (search == '集') or (search == '集体') or search == '集体所' or search == '集体所有':
            search = "J"
        if (search == '农') or (search == '农户') or search == '农户所' or search == '农户所有':
            search = "H"
        if (search == '国') or (search == '国有'):
            search = "G"

        username = request.session.get('username')
        access = User.objects.filter(username=username).values("access")
        access_list = list(access)
        a1 = str(access_list).split(':')[1].split('}')[0]
        a2 = eval(a1)
        print(a1)
        print(a2)
        idnumber = User.objects.filter(username=username).values("idnumber")
        idnumber_list = list(idnumber)
        c1 = str(idnumber_list).split(':')[1].split('}')[0]
        c2 = eval(c1)
        if a2 == "0":
            tparellogs = tparellog.objects.filter(
                Q(logid__icontains=search) | Q(serialnumber__icontains=search) | Q(fillid__icontains=search) | Q(
                    attribute__icontains=search)
                | Q(plan__icontains=search) | Q(tvariety__icontains=search) | Q(name__icontains=search)
                | Q(idnumber__icontains=search) | Q(tdate__icontains=search)
                | Q(anameone__icontains=search) | Q(aremarkone__icontains=search) | Q(adateone__icontains=search)
                | Q(anametwo__icontains=search) | Q(aremarktwo__icontains=search) | Q(adatetwo__icontains=search)
                ).values('logid', 'fillid', 'attribute', 'serialnumber', 'code',
                         'digitalid', 'plan',
                         'tvariety', 'tquantity',
                         'tage', 'tyield',
                         'ttarea',
                         'division_code', 'taddress',
                         'name', 'idnumber', 'state',
                         'tdate', 'anameone',
                         'aremarkone', 'adateone',
                         'anametwo', 'aremarktwo',
                         'adatetwo')
        else:
            tparellogs = tparellog.objects.filter(
                (Q(logid__icontains=search) | Q(serialnumber__icontains=search) | Q(fillid__icontains=search) | Q(
                    attribute__icontains=search)
                 | Q(plan__icontains=search) | Q(tvariety__icontains=search) | Q(name__icontains=search)
                 | Q(idnumber__icontains=search) | Q(tdate__icontains=search)
                 | Q(anameone__icontains=search) | Q(aremarkone__icontains=search) | Q(adateone__icontains=search)
                 | Q(anametwo__icontains=search) | Q(aremarktwo__icontains=search) | Q(adatetwo__icontains=search)
                 ), idnumber=c2).values('logid', 'fillid', 'attribute', 'serialnumber', 'code',
                                        'digitalid', 'plan',
                                        'tvariety', 'tquantity',
                                        'tage', 'tyield',
                                        'ttarea',
                                        'division_code', 'taddress',
                                        'name', 'idnumber', 'state',
                                        'tdate', 'anameone',
                                        'aremarkone', 'adateone',
                                        'anametwo', 'aremarktwo',
                                        'adatetwo')
        # tparellogs = tparellog.objects.filter(serialnumber__icontains=serialnumber).values('logid', 'fillid',
        #                                                                                    'attribute',
        #                                                                                    'serialnumber', 'code',
        #                                                                                    'digitalid', 'plan',
        #                                                                                    'tvariety', 'tquantity',
        #                                                                                    'tage', 'tyield',
        #                                                                                    'ttarea',
        #                                                                                    'division_code', 'taddress',
        #                                                                                    'name', 'idnumber', 'state',
        #                                                                                    'tdate', 'anameone',
        #                                                                                    'aremarkone', 'adateone',
        #                                                                                    'anametwo', 'aremarktwo',
        #                                                                                    'adatetwo')
        tparellogs_list = list(tparellogs)
        data = {
            'content': tparellogs_list
        }
        tparellogs_json = json.dumps(data, ensure_ascii=False, default=str)
        print("tparellogs_json:")
        print(tparellogs_json)
        return HttpResponse(tparellogs_json, content_type="application/json")


# 表tparellog添加
def TparellogaddData(request):
    global avatarUrl1, new_name1
    if (request.method == 'POST'):
        print("the POST method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        # print(int(json_result['resolution']))
        division_code = json_result['division_code']
        print(division_code)
        serialnumber = json_result['serialnumber']
        audit.objects.filter(serialnumber=serialnumber).update(anamethree=json_result['name'],adatethree=datetime.now(),lunkuo=json_result['lunkuo'])
        tparel.objects.filter(serialnumber=serialnumber).update(lunkuo=json_result['lunkuo'])

        tparellog.objects.create(
            fillid=json_result['fillid'],
            attribute=json_result['attribute'],
            serialnumber=json_result['serialnumber'],
            # digitalid=json_result['digitalid'],
            # code=json_result['code'],
            plan=json_result['plan'],
            tvariety=json_result['tvariety'],
            tquantity=int(json_result['tquantity']),
            tage=int(json_result['tage']),
            tyield=int(json_result['tyield']),
            # tarea=int(json_result['tarea']),
            ttarea=json_result['ttarea'],
            division_code=division_code,
            taddress=json_result['taddress'],
            name=json_result['name'],
            idnumber=json_result['idnumber'],
            avatar=new_name1,
            avatar1=avatarUrl1,

        ),
        # print("7688686868686868686")
        # division_code = json_result['division_code'][0] + '/' + json_result['division_code'][1] + '/' +json_result['division_code'][2],
        # print(division_code)
        # print("7688686868686868686")
        print('已进入后台')

        return HttpResponse(json_result, content_type="添加成功")


# tparlelog删除
def TparellogdeleteData(request):
    if (request.method == 'DELETE'):
        print("the DELETE method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        logid = json_result['logid']
        print("logid是多少啊？")
        print(logid)
        tparellog.objects.filter(logid=logid).delete()
        json_test = {'state': 1, 'content': ''};
        print(json.dumps(json_test));
        return HttpResponse(json.dumps(json_test, ensure_ascii=False), content_type="application/json")


# tparlelog修改
def TparellogupdateData(request):
    if (request.method == 'PUT'):
        postBody = request.body
        json_result = json.loads(postBody)
        logid = json_result['logid']
        tparel.objects.filter(logid=logid).update(
            fillid=json_result['fillid'],
            attribute=json_result['attribute'],
            serialnumber=json_result['serialnumber'],
            # digitalid=json_result['digitalid'],
            # code=json_result['code'],
            plan=json_result['plan'],
            tvariety=json_result['tvariety'],
            tquantity=int(json_result['tquantity']),
            tage=int(json_result['tage']),
            tyield=int(json_result['tyield']),
            # tarea=int(json_result['tarea']),
            ttarea=json_result['ttarea'],
            division_code=json_result['division_code'][0] + '/' + json_result['division_code'][1] + '/' +
                          json_result['division_code'][
                              2],
            taddress=json_result['taddress'],

        )
        json_test = {'state': 1, 'content': ''};
        print(json.dumps(json_test));
        return HttpResponse(json.dumps(json_test, ensure_ascii=False), content_type="application/json")


# 表audit
# 表audit读取
def AuditData(request):
    username = request.session.get('username')
    idnumber = User.objects.filter(username=username).values("idnumber")
    idnumber_list = list(idnumber)
    c1 = str(idnumber_list).split(':')[1].split('}')[0]
    c2 = eval(c1)
    access = User.objects.filter(username=username).values("access")
    plan = tparel.objects.values("plan")
    paln_list = list(plan)

    print("p1shishenemem")
    print(paln_list)
    print("p1shishenemem")
    access_list = list(access)
    a1 = str(access_list).split(':')[1].split('}')[0]
    a2 = eval(a1)
    if a2 == "1":
        audits = audit.objects.filter((Q(plan="添加茶田") | Q(plan="重新种茶") | Q(plan="增加面积") | Q(plan="减少面积")), resultone=1,
                                      idnumber=c2).values()

    else:
        audits = audit.objects.filter((Q(plan="添加茶田") | Q(plan="重新种茶") | Q(plan="增加面积") | Q(plan="减少面积")),
                                      resultone=1).values()
    # audits = audit.objects.values()
    audits_list = list(audits)
    data = {
        'content': audits_list
    }
    audits_json = json.dumps(data, ensure_ascii=False, default=str)
    return HttpResponse(audits_json, content_type="application/json")


def Audit1Data(request):
    # global where
    username = request.session.get('username')
    idnumber = User.objects.filter(username=username).values("idnumber")
    idnumber_list = list(idnumber)
    c1 = str(idnumber_list).split(':')[1].split('}')[0]
    c2 = eval(c1)
    access = User.objects.filter(username=username).values("access")
    access_list = list(access)
    a1 = str(access_list).split(':')[1].split('}')[0]
    a2 = eval(a1)
    plan = tparel.objects.values("plan")
    paln_list = list(plan)

    print("p1shishenemem")
    print(paln_list)
    print("p1shishenemem")
    # (Q(plan="添加茶园") | Q(plan="重新种茶")| Q(plan="不再种茶")| Q(plan="增加面积")| Q(plan="减少面积")
    if a2 == '1':
        audit.objects.filter(plan="不再种茶").update(resultone=3)
        audits = audit.objects.filter(((Q(resultone=0) | Q(resultone=2)) | (Q(resultone=3, plan="不再种茶"))),
                                      idnumber=c2).values()

    else:
        audit.objects.filter(plan="不再种茶").update(resultone=3)
        audits = audit.objects.filter(((Q(resultone=0) | Q(resultone=2)) | (Q(resultone=3, plan="不再种茶"))), ).values()

    audits_list = list(audits)
    data = {
        'content': audits_list
    }
    audits_json = json.dumps(data, ensure_ascii=False, default=str)
    return HttpResponse(audits_json, content_type="application/json")


# # 表audit1增加
def AuditaddData(request):
    global avatarUrl1, new_name1, realName3, idnumber3
    if (request.method == 'POST'):
        print("the POST method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        print("54657575768686886868")
        division_code = json_result['division_code'][0] + '/' + json_result['division_code'][1] + '/' + \
                        json_result['division_code'][2]
        # division_code=json_result['division_code']
        print(division_code)
        # fillid=json_result['fillid']
        # print(fillid)
        print("54657575768686886868")
        audit.objects.create(
            fillid=json_result['fillid'],
            attribute=json_result['attribute'],
            serialnumber=json_result['serialnumber'],
            plan=json_result['plan'],
            tvariety=json_result['tvariety'],
            tquantity=int(json_result['tquantity']),
            tage=int(json_result['tage']),
            tyield=int(json_result['tyield']),
            ttarea=json_result['ttarea'],
            division_code=division_code,
            taddress=json_result['taddress'],
            avatar=new_name1,
            avatar1=avatarUrl1,

        ),

        division_code = division_code
        division_code1 = str(division_code).split('/')[1]
        print("division_code1应该是有值吧")
        print(division_code1)
        print("division_code1应该是有值吧")
        serialnumber = json_result['serialnumber']
        audit.objects.filter(serialnumber=serialnumber).update(name=realName3, idnumber=idnumber3, state=0)

        print('已进入后台')

        return HttpResponse(json_result, content_type="添加成功")


# # 表audit2增加
def Auditadd2Data(request):
    global avatarUrl1, new_name1
    if (request.method == 'POST'):
        print("the POST method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        print("54657575768686886868")
        division_code = json_result['division_code']
        print(division_code)

        print("54657575768686886868")
        audit.objects.create(
            fillid=json_result['fillid'],
            attribute=json_result['attribute'],
            serialnumber=json_result['serialnumber'],
            plan=json_result['plan'],
            tvariety=json_result['tvariety'],
            tquantity=int(json_result['tquantity']),
            tage=int(json_result['tage']),
            tyield=int(json_result['tyield']),
            ttarea=json_result['ttarea'],
            division_code=division_code,
            taddress=json_result['taddress'],
            name=json_result['name'],
            idnumber=json_result['idnumber'],
            avatar=new_name1,
            avatar1=avatarUrl1,

        ),
        serialnumber = json_result['serialnumber']
        audit.objects.filter(serialnumber=serialnumber).update(state=0, code='')
        print('已进入后台')
        return HttpResponse(json_result, content_type="添加成功")


#
# 表audit删除
def AuditdeleteData(request):
    if (request.method == 'DELETE'):
        print("the DELETE method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        auditid = json_result['auditid']
        print("auditid是多少啊？")
        print(auditid)
        audit.objects.filter(auditid=auditid).delete()
        json_test = {'state': 1, 'content': ''};
        print(json.dumps(json_test, default=str));
        return HttpResponse(json.dumps(json_test, ensure_ascii=False), content_type="application/json")

    # global totle
    # global total
    # lists1 = audit.objects.values('division_code')
    # print(lists1)
    # lists2 = audit.objects.values('attribute')
    # lists3 = audit.objects.values('serialnumber')
    # lists4 = audit.objects.values('auditid')
    # id_list = list(lists1)
    # print(id_list)
    # type_list = list(lists2)
    # print(type_list)
    # platcode_list = list(lists3)
    # print(platcode_list)
    # key_list = list(lists4)
    # print(key_list)
    # for i in range(len(id_list)):
    #     a = id_list[i]
    #     print(a)
    #     a1 = str(a).split(':')[1].split('\'')[1]
    #     print(a1)
    #     b = type_list[i]
    #     b1 = str(b).split(':')[1].split('\'')[1]
    #     c = platcode_list[i]
    #     c1 = str(c).split(':')[1].split('\'')[1]  # char型变量分割
    #     d = key_list[i]
    #     print(d)
    #     d1 = str(d).split(':')[1].split('\'')[1]  # char型变量分割
    #     # d1 = str(d).split(':')[1].split('}')[0]  # int型变量分割
    #     print('didezhi')
    #     print(d1)
    #     uu = 'u'
    #     totle = a1 + b1 + c1
    #
    #     def getrate_random():
    #         list1 = []
    #         for i in range(4):
    #             yan = random.randint(0, 9)
    #             list1.append(yan)
    #         return str(list1)
    #
    #     g = getrate_random()
    #     a = str(g[1]) + str(g[4]) + str(g[7]) + str(g[10])
    #     print('adequzhi')
    #     print(a)
    #     total = uu + totle + a
    #     print('totaldezhi')
    #     print(total)
    # audit.objects.filter(auditid=d1).update(code=totle)
    # audit.objects.filter(auditid=d1).update(digitalid=total)
    # print(totle)
    #
    # return HttpResponse(totle, content_type="application/json")


# 表audit修改
def AuditupdateData(request):
    global platcode
    global serialnumber
    if (request.method == 'PUT'):
        postBody = request.body
        json_result = json.loads(postBody)
        auditid = json_result['auditid']
        plan = json_result['plan']
        print(plan)
        audit.objects.filter(auditid=auditid).update(
            # auditid=json_result['auditid'],
            # fillid=json_result['fillid'],
            attribute=json_result['attribute'],
            serialnumber=json_result['serialnumber'],
            # digitalid=json_result['digitalid'],
            # code=json_result['code'],
            plan=json_result['plan'],
            tvariety=json_result['tvariety'],
            tquantity=int(json_result['tquantity']),
            tage=int(json_result['tage']),
            tyield=int(json_result['tyield']),
            # tarea=int(json_result['tarea']),
            ttarea=json_result['ttarea'],
            # division_code=json_result['division_code'][0] + '/' + json_result['division_code'][1] + '/' +
            #               json_result['division_code'][2],
            division_code=json_result['division_code'],
            taddress=json_result['taddress'],
            name=json_result['name'],
            idnumber=json_result['idnumber'],
            resultone=int(json_result['resultone']),
            anameone=json_result['anameone'],
            aremarkone=json_result['aremarkone'],

        )
        resultone = int(json_result['resultone'])

        audit.objects.filter(auditid=auditid, resultone=resultone).update(
            adateone=datetime.datetime.now())
        # audit.objects.filter(auditid=auditid, resultone=resultone).update(adateone=(datetime.now()+timedelta(hours=-8)))
        # # resulttwo = int(json_result['resulttwo'])
        # audit.objects.filter(resulttwo=resulttwo,auditid=auditid).update(adatetwo=datetime.now(), )
        #
        # plan = json_result['plan']
        # print(plan)
        # resultone = json_result['resultone']
        # print(resultone)
        # # if (plan == '添加茶园'):
        serialnumber = json_result['serialnumber']
        print(serialnumber)
        # audit.objects.filter(resultone=0,serialnumber=serialnumber).update(state=1)
        # audit.objects.filter(resultone=2,serialnumber=serialnumber).update(state=4)
        serialnumber = json_result['serialnumber']
        print(serialnumber)
        # 1019修改#1019修改#1019修改#1019修改#1019修改#1019修改#1019修改#1019修改#1019修改#1019修改#1019修改#1019修改
        anameone = json_result['anameone']
        aremarkone = json_result['aremarkone']
        if (resultone > 1):
            tparel.objects.filter(serialnumber=serialnumber).update(state=4, resultone=2)
            # tparel.objects.filter(serialnumber=serialnumber, plan="不再种茶").update(state=0)
            audit.objects.filter(serialnumber=serialnumber, auditid=auditid).update(state=4)
            tparellog.objects.filter(serialnumber=serialnumber).update(state=4)
            #    , anameone=anameone,
            # aremarkone=aremarkone,
            # adateone=datetime.datetime.now())

        elif (resultone < 1):
            # tparellog.objects.filter(serialnumber=serialnumber).update(state=3)
            # audit.objects.filter(serialnumber=serialnumber).update(state=3)
            tparellog.objects.filter(serialnumber=serialnumber).update(state=1)
            audit.objects.filter(serialnumber=serialnumber, auditid=auditid).update(state=1)
            tparel.objects.filter(serialnumber=serialnumber).update(state=1, resultone=0, anameone=anameone,
                                                                    aremarkone=aremarkone,
                                                                    adateone=datetime.datetime.now())
            # tparel.objects.filter(serialnumber=serialnumber, plan="不再种茶").update(state=0,resultone=0, anameone=anameone,
            #                                                         aremarkone=aremarkone,
            #                                                         adateone=datetime.datetime.now())
        # serialnumber = json_result['serialnumber']
        # 1019修改#1019修改#1019修改#1019修改#1019修改#1019修改#1019修改#1019修改#1019修改#1019修改#1019修改#1019修改
        # 取出来村委会所对应的行政区划码,生成地块编码测试测试测试测试测试1111111111111111111111111111111111111111111111111
        co = json_result['division_code']
        co1 = list(co)
        attribute = audit.objects.filter(auditid=auditid).values('attribute')
        attributes = str(list(attribute)).split(':')[1].split('}')[0]
        serialnumber = audit.objects.filter(auditid=auditid).values('serialnumber')
        serialnumbers = str(list(serialnumber)).split(':')[1].split('}')[0]

        # serialnumber1 = eval(serialnumbers)
        def getrate_random():
            list1 = []
            for i in range(4):
                yan = random.randint(0, 9)
                list1.append(yan)
            return str(list1)

        g1 = getrate_random()
        g11 = str(g1[1]) + str(g1[4]) + str(g1[7]) + str(g1[10])
        if co1[0] == "3":
            platcode = co + eval(attributes) + eval(serialnumbers)
            print(platcode)
            d1 = 'u'
            digital = d1 + platcode + g11
            print(platcode)
            audit.objects.filter(auditid=auditid, state=1).update(code=platcode, digitalid=digital)
            tparel.objects.filter(serialnumber=eval(serialnumbers), state=1).update(code=platcode, digitalid=digital)
            tparellog.objects.filter(serialnumber=eval(serialnumbers), state=1).update(code=platcode, digitalid=digital)
            # tparellog.objects.filter(serialnumber=eval(serialnumbers), state=3).update(code=platcode, digitalid=digital)

        else:
            co = str(co).split('/')[2]
            a1 = searchtownship.objects.filter(villagename=co).values("villagecode")
            villagecode = str(list(a1)).split(':')[1].split('}')[0]
            platcode = eval(villagecode) + eval(attributes) + eval(serialnumbers)
            d1 = 'u'
            digital = d1 + platcode + g11
            audit.objects.filter(auditid=auditid, state=1).update(code=platcode, digitalid=digital)
            tparel.objects.filter(serialnumber=eval(serialnumbers), state=1).update(code=platcode, digitalid=digital)
            tparellog.objects.filter(serialnumber=eval(serialnumbers), state=1).update(code=platcode, digitalid=digital)

            # villagecode =eval(str(list(a1)).split(':')[1].split('}')[0])
        # 取出来村委会所对应的行政区划码,生成地块编码1111111111111111111111111111111111111
        # audit.objects.filter(state=1, serialnumber=eval(serialnumbers)).update(code=platcode)
        # audit.objects.filter(state=4, serialnumber=eval(serialnumbers)).update(code='',digitalid='')
        audit.objects.filter(state=3, serialnumber=eval(serialnumbers)).update(code=platcode)
        audit.objects.filter(state=4, serialnumber=eval(serialnumbers)).update(code='', digitalid='')
        # if state == 3:
        #     tparel.objects.filter(serialnumber=serialnumber).update(state='3')

        # # audit.objects.filter(resultone=0, plan='添加茶田').update(state=1)
        # # audit.objects.filter(resultone=2, plan='添加茶田').update(resultone=2, state=4)
        # # audit.objects.filter(resultone=2).filter(
        # #     Q(plan='重新种茶') | Q(plan='不再种茶') | Q(plan='增大面积') | Q(plan='减少面积')).update(resultone=2, state=3)
        # # audit.objects.filter(resultone=1).filter(
        # #     Q(plan='重新种茶') | Q(plan='不再种茶') | Q(plan='增大面积') | Q(plan='减少面积')).update(resultone=1, state=3)
        # # fillid = json_result['fillid']
        # # print(fillid)

        #
        # # if (resultone > 1 and plan == '添加茶田'):
        # #     tparel.objects.filter(serialnumber=serialnumber).update(state='4', resultone='2')
        # # elif (resultone < 1 and plan == '添加茶田'):
        # #     tparel.objects.filter(serialnumber=serialnumber).update(state='1', resultone='0')
        # tvariety = json_result['tvariety']
        # serialnumber = json_result['serialnumber']
        # tquantity = int(json_result['tquantity'])
        # tage = int(json_result['tage'])
        # tyield = int(json_result['tyield'])
        # tarea = int(json_result['tarea'])
        # ttarea = int(json_result['ttarea'])
        # resultone = int(json_result['resultone'])
        # print(resultone)
        # anameone = json_result['anameone']
        # aremarkone = json_result['aremarkone']
        #
        # tparel.objects.filter(resultone=resultone, serialnumber=serialnumber).update(
        #
        #     tvariety=tvariety,
        #     tquantity=tquantity,
        #     tage=tage,
        #     tyield=tyield,
        #     tarea=tarea,
        #     ttarea=ttarea,
        #     anameone=anameone,
        #     aremarkone=aremarkone,
        # )
        # tvariety = json_result['tvariety']
        # outside.objects.create(serialnumber=serialnumber,tvariety=tvariety)

        # tparel.objects.filter(serialnumber=tem).update(
        #     state=json_result['state'],
        # )
        json_test = {'state': 1, 'content': ''};
        print(json.dumps(json_test, default=str));
        return HttpResponse(json.dumps(json_test, ensure_ascii=False), content_type="application/json")


# 表audit查询
def AuditqueryData(request):
    global auditquery
    if (request.method == 'POST'):
        print("the POST method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        # plan = json_result['plan']
        search = json_result['search']
        if (search == '集') or (search == '集体') or search == '集体所' or search == '集体所有':
            search = "J"
        if (search == '农') or (search == '农户') or search == '农户所' or search == '农户所有':
            search = "H"
        if (search == '国') or (search == '国有'):
            search = "G"

        username = request.session.get('username')
        access = User.objects.filter(username=username).values("access")
        access_list = list(access)
        a1 = str(access_list).split(':')[1].split('}')[0]
        a2 = eval(a1)
        print(a1)
        print(a2)
        idnumber = User.objects.filter(username=username).values("idnumber")
        idnumber_list = list(idnumber)
        c1 = str(idnumber_list).split(':')[1].split('}')[0]
        c2 = eval(c1)
        if a2 == "0":
            auditquery = audit.objects.filter(
                Q(auditid__icontains=search) | Q(serialnumber__icontains=search) | Q(fillid__icontains=search) | Q(
                    attribute__icontains=search)
                | Q(plan__icontains=search) | Q(tvariety__icontains=search) | Q(name__icontains=search)
                | Q(idnumber__icontains=search) | Q(tdate__icontains=search)
                | Q(anameone__icontains=search) | Q(aremarkone__icontains=search) | Q(adateone__icontains=search)
                | Q(anametwo__icontains=search) | Q(aremarktwo__icontains=search) | Q(adatetwo__icontains=search)
                ).values('auditid', 'fillid', 'attribute', 'serialnumber'
                         , 'code', 'digitalid', 'plan', 'tvariety',
                         'tquantity', 'tage', 'tyield',
                         'ttarea', 'division_code', 'taddress',
                         'name', 'idnumber', 'state', 'tdate', 'anameone',
                         'aremarkone', 'resultone', 'adateone',
                         'anametwo', 'aremarktwo',
                         'adatetwo')
        else:
            auditquery = audit.objects.filter(
                (Q(auditid__icontains=search) | Q(serialnumber__icontains=search) | Q(fillid__icontains=search) | Q(
                    attribute__icontains=search)
                 | Q(plan__icontains=search) | Q(tvariety__icontains=search) | Q(name__icontains=search)
                 | Q(idnumber__icontains=search) | Q(tdate__icontains=search)
                 | Q(anameone__icontains=search) | Q(aremarkone__icontains=search) | Q(adateone__icontains=search)
                 | Q(anametwo__icontains=search) | Q(aremarktwo__icontains=search) | Q(adatetwo__icontains=search)
                 ), idnumber=c2).values('auditid', 'fillid', 'attribute', 'serialnumber'
                                        , 'code', 'digitalid', 'plan', 'tvariety',
                                        'tquantity', 'tage', 'tyield',
                                        'ttarea', 'division_code', 'taddress',
                                        'name', 'idnumber', 'state', 'tdate', 'anameone',
                                        'aremarkone', 'resultone', 'adateone',
                                        'anametwo', 'aremarktwo',
                                        'adatetwo')

        auditquery_list = list(auditquery)
        data = {
            'content': auditquery_list
        }
        auditquery_json = json.dumps(data, ensure_ascii=False, default=str)
        print("auditquery_json:")
        print(auditquery_json)
        return HttpResponse(auditquery_json, content_type="application/json")


# 表township
# 表township读取
def TownshipData(request):
    townships = township.objects.values()
    townships_list = list(townships)
    data = {
        'content': townships_list
    }
    townships_json = json.dumps(data, ensure_ascii=False, default=str)
    return HttpResponse(townships_json, content_type="application/json")


# 表township查询
def TownshipqueryData(request):
    if (request.method == 'POST'):
        print("the POST method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        # town = json_result['town']
        search = json_result['search']
        print(search)
        townshipquery = township.objects.filter(Q(town__icontains=search) | Q(village__icontains=search)).values('id',
                                                                                                                 'village',
                                                                                                                 'town', )
        townshipquery_list = list(townshipquery)
        data = {
            'content': townshipquery_list
        }
        townshipquery_json = json.dumps(data, ensure_ascii=False)
        print("townshipquery_json:")
        print(townshipquery_json)
        return HttpResponse(townshipquery_json, content_type="application/json")


# 表account
# 表account读取
def AccountData(request):
    accounts = account.objects.values()
    accounts_list = list(accounts)
    data = {
        'accountdata': accounts_list
    }
    accounts_json = json.dumps(data, ensure_ascii=False, default=str)
    return HttpResponse(accounts_json, content_type="application/json")


# 表account添加
def AccountaddData(request):
    if (request.method == 'POST'):
        print("the POST method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        password1 = json_result['password']
        oldpassword1 = json_result['oldpassword']
        renewpassword1 = json_result['renewpassword']

        bytes1 = pickle.dumps(password1)
        password2 = base64.b64encode(bytes1)
        password = str(password2, 'utf-8')

        bytes2 = pickle.dumps(oldpassword1)
        oldpassword2 = base64.b64encode(bytes2)
        oldpassword = str(oldpassword2, 'utf-8')

        bytes3 = pickle.dumps(renewpassword1)
        renewpassword2 = base64.b64encode(bytes3)
        renewpassword = str(renewpassword2, 'utf-8')
        print("添加这里这三种密码都是什么东西呢")
        print(oldpassword)
        print(password)
        print(renewpassword)
        print("添加这里三种密码都是什么东西呢")
        account.objects.create(
            # oldpassword=json_result['oldpassword'],
            # password=json_result['password'],
            # renewpassword=json_result['renewpassword'],
            oldpassword=oldpassword,
            password=password,
            renewpassword=renewpassword,

        )

        return HttpResponse(json_result, content_type="application/json")


# 表account删除
def AccountdeleteData(request):
    if (request.method == 'GET'):
        print("the GET method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        id = json_result['id']
        print("id是多少啊？")
        print(id)
        account.objects.filter(id=id).delete()
        json_test = {'state': 1, 'content': ''};
        print(json.dumps(json_test));
        return HttpResponse(json.dumps(json_test, ensure_ascii=False), content_type="application/json")


# 审核id A 行政区划码 时间 4位序号

# 表account修改

def AccountupdateData(request):
    if (request.method == 'PUT'):
        postBody = request.body
        json_result = json.loads(postBody)

        password1 = json_result['password']
        oldpassword1 = json_result['oldpassword']
        renewpassword1 = json_result['renewpassword']

        bytes1 = pickle.dumps(password1)
        password2 = base64.b64encode(bytes1)
        password = str(password2, 'utf-8')

        bytes2 = pickle.dumps(oldpassword1)
        oldpassword2 = base64.b64encode(bytes2)
        oldpassword = str(oldpassword2, 'utf-8')

        bytes3 = pickle.dumps(renewpassword1)
        renewpassword2 = base64.b64encode(bytes3)
        renewpassword = str(renewpassword2, 'utf-8')
        print("这三种密码都是什么东西呢")
        print(oldpassword)
        print(password)
        print(renewpassword)
        print("这三种密码都是什么东西呢")
        account.objects.update(
            password=password,
            oldpassword=oldpassword,
            renewpassword=renewpassword,
        )
        # request.session['username'] = username
        username = request.session.get('username')

        print(password)
        User.objects.filter(username=username).update(password=password)

        json_test = {'state': 1, 'content': ''};
        print(json.dumps(json_test));
        return HttpResponse(json.dumps(json_test, ensure_ascii=False), content_type="application/json")


# account 查询
def AccountqueryData(request):
    if (request.method == 'POST'):
        print("the POST method")
        postBody = request.body
        print(postBody)
        json_result = json.loads(postBody)
        id = json_result['id']
        accountquery = account.objects.filter(id=id).values('id', 'oldpassword' 'password', 'renewpassword')
        accountquery_list = list(accountquery)
        data = {
            'content': accountquery_list
        }
        accountquery_json = json.dumps(data, ensure_ascii=False)
        print("accountquery_json:")
        print(accountquery_json)
        return HttpResponse(accountquery_json, content_type="application/json")
# # # 编码组成
# # def parelcodeData(request):
# #     global totle
# #     lists1 = parelcode.objects.values('pcode')
# #     lists2 = parelcode.objects.values('quality')
# #     lists3 = parelcode.objects.values('pserial')
# #     pcode = list(lists1)
# #     quality = list(lists2)
# #     pserial = list(lists3)
# #     for i in range(len(pcode)):
# #         a = pcode[i]
# #         a1 = str(a).split(':')[1].split('\'')[1]
# #         b = quality[i]
# #         b1 = str(b).split(':')[1].split('\'')[1]
# #         c = pserial[i]
# #         c1 = str(c).split(':')[1].split('\'')[1]
# #         totle = a1 + b1 + c1
# #         parelcode1.objects.create(code=totle, pcode=a1, quality=b1, pserial=c1)
# #         print(totle)
# #
# #     return HttpResponse(totle, content_type="application/json")    return HttpResponse(digitalquery_json, content_type="application/jso
# 权属人面积内容


# 表prosearch读取
def prosearchData(request):
    datas = prosearch.objects.values()
    datas_list = list(datas)
    data = {
        'content': datas_list
    }
    datas_json = json.dumps(data, ensure_ascii=False, default=str)
    return HttpResponse(datas_json, content_type="application/json")
# 表prosearch查询
def proqueryData(request):
    if (request.method == 'POST'):
        postBody = request.body
        print("1111111111111",postBody)
        json_result = json.loads(postBody)
        print("222222222222222", json_result)
        name= json_result['search']
        proquery = prosearch.objects.filter(sur_name=name).values('sur_id', 'sur_name', 'sur_area','sur_type','sur_batch','sur_createdAt','sur_instatus','sur_avatar')
        proquery_list = list(proquery)
        data = {
            'content': proquery_list
        }
        # proquery_json = json.dumps(data, ensure_ascii=False)
        # return HttpResponse(proquery_json, content_type="application/json")
        return JsonResponse(data)
# 表prosearch新增
# def proaddData(request):
#     global  new_name1
#     if (request.method == 'POST'):
#         print("the POST method")
#         postBody = request.body
#         print("新增数据",postBody)
#         json_result = json.loads(postBody)
#         # id = json_result['id']
#         # status='0'
#         prosearch.objects.create(
#             #id=json_result['id'],
#             sur_name=json_result['name'],
#             sur_area=json_result['area'],
#             sur_type=json_result['type'],
#             sur_batch=json_result['batch'],
#             sur_createdAt =json_result['createdAt'],
#             sur_instatus=json_result['instatus'],
#             sur_avatar=new_name1,
#         ),
#         return HttpResponse(json_result, content_type="添加成功")
def proaddData(request):
    global new_name1
    if 'new_name1' not in globals() or not new_name1:
        new_name1 = 'default_avatar.png'  # 确保默认头像文件名正确

    if request.method == 'POST':
        try:
            postBody = request.body
            json_result = json.loads(postBody)
            print("添加数据json",json_result)
            prosearch.objects.create(
                sur_name=json_result['name'],
                sur_area=json_result['area'],
                sur_type=json_result['type'],
                sur_batch=json_result['batch'],
                sur_createdAt=json_result['createdAt'],
                sur_instatus=json_result['instatus'],
                sur_avatar=new_name1,
            )

            return HttpResponse("添加成功", content_type="application/json")
        except Exception as e:
            return HttpResponse(f"添加失败: {e}", content_type="application/json", status=500)
    else:
        return HttpResponse("仅支持 POST 方法", content_type="application/json", status=405)


#表prosearch删除数据
def prodeleteData(request):
    if (request.method == 'DELETE'):
        print("the GET method")
        postBody = request.body
        # print(postBody)
        # print('是在这里吗')
        json_result = json.loads(postBody)
        # print(3333333333)
        # print(json_result)
        id = json_result
        # print("id是多少啊？")
        # print(id)
        prosearch.objects.filter(sur_id=id).delete()
        json_test = {'code': 1, 'content': ''};
        print(json.dumps(json_test));
        return HttpResponse(json.dumps(json_test, ensure_ascii=False), content_type="application/json")
#表prosearch的更新操作
def todoeditData(request):
    global new_name1
    if (request.method == 'PUT'):
        postBody = request.body
        print("表prosearch的更新操作",postBody)
        json_result = json.loads(postBody)
        value = json_result['value']
        id = value['id']
        prosearch.objects.filter(sur_id=id).update(
            # name=value['name'],
            # area=value['area'],
            sur_instatus=value['instatus'],
            # avatar=new_name1,
        )
        json_test = {'state': 1, 'content': ''};
        print(json.dumps(json_test));
        return HttpResponse(json.dumps(json_test, ensure_ascii=False), content_type="application/json")

#总资源数量
def sumprosearch(request):
    # # 获取当前用户的用户名
    # username = request.session.get('username')
    #
    # # 获取用户的idnumber
    # idnumber = User.objects.filter(username=username).values("idnumber")
    # idnumber_list = list(idnumber)
    # c1 = str(idnumber_list).split(':')[1].split('}')[0]
    # c2 = eval(c1)
    #
    # # 获取用户的访问级别
    # access = User.objects.filter(username=username).values("access")
    # access_list = list(access)
    # a1 = str(access_list).split(':')[1].split('}')[0]
    # a2 = eval(a1)

    # 根据访问级别获取数据
    # if a2 == "1":
    # total_count = prosearch.objects.filter(sur_idnumber=c2).count()
    # type_count = prosearch.objects.filter(sur_idnumber=c2).values('type').distinct().count()
    # surveyed_count = prosearch.objects.filter(sur_idnumber=c2, sur_instatus=1).count()
    # not_surveyed_count = prosearch.objects.filter(sur_idnumber=c2, sur_instatus=0).count()

    # else:
    total_count = prosearch.objects.count()
    type_count = prosearch.objects.values('sur_type').distinct().count()
    surveyed_count = prosearch.objects.filter(sur_instatus=1).count()
    not_surveyed_count = prosearch.objects.filter(sur_instatus=0).count()

    # 构造响应数据
    data = {
        'total_count': total_count,
        'type_count': type_count,
        'surveyed_count': surveyed_count,
        'not_surveyed_count': not_surveyed_count,
    }
    print("prosearch各数量",data)
    # 转换为JSON并返回响应
    sum_prosearch_json = json.dumps(data, ensure_ascii=False, default=str)
    return HttpResponse(sum_prosearch_json, content_type="application/json")



#各种类数量统计
def basic_situation_statistics(request):
    # 获取当前用户的用户名
    # username = request.session.get('username')
    #
    # # 获取用户的idnumber
    # idnumber = User.objects.filter(username=username).values("idnumber")
    # idnumber_list = list(idnumber)
    # c1 = str(idnumber_list).split(':')[1].split('}')[0]
    # c2 = eval(c1)
    #
    # # 获取用户的访问级别
    # access = User.objects.filter(username=username).values("access")
    # access_list = list(access)
    # a1 = str(access_list).split(':')[1].split('}')[0]
    # a2 = eval(a1)

    # # 根据访问级别获取数据
    # if a2 == "1":
    #     # 用户为特定级别，仅统计自己的数据
    #     basic_situation_data = prosearch.objects.filter(sur_idnumber=c2).values('sur_type').annotate(
    #         vquantity=Count('sur_type'),
    #         vyield=Count(Case(When(sur_instatus=1, then=1), output_field=IntegerField())),
    #         varea=Count(Case(When(sur_instatus=0, then=1), output_field=IntegerField())),
    #     )
    # else:
        # 用户为其他级别，统计所有数据
    basic_situation_data = prosearch.objects.values('sur_type').annotate(
        vquantity=Count('sur_type'),
        vyield=Count(Case(When(sur_instatus=1, then=1), output_field=IntegerField())),
        varea=Count(Case(When(sur_instatus=0, then=1), output_field=IntegerField())),
    )

    # 转换为列表
    basic_situation_list = list(basic_situation_data)

    # 构造响应数据
    response_data = {
        'basic_situation_data': basic_situation_list,
    }

    # 转换为JSON并返回响应
    basic_situation_json = json.dumps(response_data, ensure_ascii=False, default=str)
    return HttpResponse(basic_situation_json, content_type="application/json")



# 2024 06 17 yang20241208
#---------------------------------------
from .models import MapImage

def get_map_image(request):
    title = request.GET.get('name')

    if title:
        image = get_object_or_404(MapImage, title=title)
    else:
        return JsonResponse({'error': 'No id or title provided'}, status=400)

    # 获取原始图片的 URL
    original_url = image.image.url
    # 获取缩略图片的 URL
    thumbnail_url = original_url[:17] + "/thumbnails" + original_url[17:]

    return JsonResponse({
        'id': image.id,
        'title': image.title,
        'original_url': original_url,
        'thumbnail_url': thumbnail_url,
    })


def get_relics(request):
    print('返回relics数据')
    # 假设您有一些坐标数据，这里以列表形式表示
    relicsdata = relics.objects.values()
    relics_list = list(relicsdata)

    data = {
        'relics': relics_list
    }
    return JsonResponse(data)


def search_relics(request):
    if request.method == 'GET':
        raw_keyword = request.GET.get('keyword', '')
        # 使用 split() 方法来分割字符串，并只获取第一个部分（即去除了参数和值）
        keyword = raw_keyword.split('?')[0]
        print('获取到了！！！', keyword)
        # 执行模糊搜索
        results = relics.objects.filter(name__icontains=keyword).values()
        print(results)
        # 将结果转换为JSON格式并返回给前端
        relics_list = list(results)
        data = {
            'results': relics_list
        }
    return JsonResponse(data)


# wangjiaqian-------------------

# # 表Post读取
# def postData(request):
#     posts = Post.objects.values()
#     posts_list = list(posts)
#     data = {
#         'content': posts_list
#     }
#     posts_json = json.dumps(data, ensure_ascii=False, default=str)
#     return HttpResponse(posts_json, content_type="application/json")
#
# # 表Post查询
# def postQueryData(request):
#     if request.method == 'POST':
#         postBody = request.body
#         json_result = json.loads(postBody)
#         title = json_result.get('title', '')
#         posts = Post.objects.filter(title__icontains=title).values('id', 'title', 'content', 'username', 'created_at')
#         posts_list = list(posts)
#         data = {
#             'content': posts_list
#         }
#         return JsonResponse(data)
#     return JsonResponse({'error': 'Invalid request method'}, status=400)
#
# # 表Post新增
# def postAddData(request):
#     if request.method == 'POST':
#         postBody = request.body
#         json_result = json.loads(postBody)
#         new_post = Post.objects.create(
#             title=json_result['title'],
#             content=json_result['content'],
#             username=json_result.get('username', '匿名用户'),
#             created_at=datetime.datetime.now()
#         )
#         new_post.save()
#         return JsonResponse({'message': '添加成功'}, status=201)
#     return JsonResponse({'error': 'Invalid request method'}, status=400)
# 表Post读取
def postData(request):
    posts = Post.objects.values()
    posts_list = list(posts)
    data = {
        'content': posts_list
    }
    posts_json = json.dumps(data, ensure_ascii=False, default=str)
    return HttpResponse(posts_json, content_type="application/json")

# 表Post查询
def postQueryData(request):
    if request.method == 'POST':
        postBody = request.body
        json_result = json.loads(postBody)
        title = json_result.get('title', '')
        posts = Post.objects.filter(title__icontains=title).values('id', 'title', 'content', 'username', 'created_at')
        posts_list = list(posts)
        data = {
            'content': posts_list
        }
        return JsonResponse(data)
    return JsonResponse({'error': 'Invalid request method'}, status=400)

# 表Post新增
def postAddData(request):
    if request.method == 'POST':
        postBody = request.body
        json_result = json.loads(postBody)
        username1 = request.session.get('username')
        print(username1)

        new_post = Post.objects.create(
            title=json_result['title'],
            content=json_result['content'],
            username=json_result.get('username',username1),
            created_at=datetime.datetime.now()
        )
        new_post.save()
        print(new_post)
        return JsonResponse({'message': '添加成功'}, status=201)
    return JsonResponse({'error': 'Invalid request method'}, status=400)

from django.contrib.auth import authenticate
def login_view(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        username = data.get('username')
        password = data.get('password')
        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            return JsonResponse({'message': 'Login successful'})
        else:
            return JsonResponse({'error': 'Invalid credentials'}, status=400)
    return JsonResponse({'error': 'Invalid request method'}, status=400)

#@login_required
def current_user_view(request):
    user = request.user
    return JsonResponse({'username': user.username, 'email': user.email})



from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import Post
from .serializers import PostSerializer

class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer

    @action(detail=True, methods=['delete'])
    def delete_post(self, request, pk=None):
        try:
            post = self.get_object()
            post.delete()
            return Response(status=status.HTTP_204_NO_CONTENT)
        except Post.DoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)

#Post删除帖子
def postDeleteData(request):
    if request.method == 'POST':
        try:
            # 从请求体中获取 post_id
            data = json.loads(request.body)
            post_id = data.get('post_id')
            if not post_id:
                return JsonResponse({'error': '缺少 post_id'}, status=400)
            post = get_object_or_404(Post, id=post_id)
            post.delete()
            return JsonResponse({'message': '帖子已成功删除'}, status=200)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=500)

    return JsonResponse({'error': '无效的请求方法'}, status=400)


# ====================================================================================
# ====================================================================================
# ====================================================================================


# Create your views here.


import base64
import json
import pickle
import random

import requests
from django.http import HttpResponse, JsonResponse
from django.core.files.storage import FileSystemStorage
from django.views.decorators.csrf import csrf_exempt
import django.core.files.storage
import os
from django.shortcuts import render, redirect
# from .admin import CulturalMapAdmin
# from .models import CulturalMap, PicInformation, inform
from django.views.decorators.http import require_POST
from django.http import FileResponse
from django.shortcuts import render, get_object_or_404
from django.conf import settings
import cv2
import numpy as np
from django.views.decorators.http import require_http_methods
import re
from PIL import Image, ImageFilter, ImageEnhance
import io
from io import BytesIO
from urllib.parse import quote
from django.http import HttpResponse, Http404
from django.views.decorators.http import require_GET
from django.core.files.base import ContentFile
# split_and_predict
from cyapp.tool.visual import split_and_predict1
from django.http import JsonResponse
from django.core.files.base import ContentFile
from io import BytesIO
from PIL import Image, ImageDraw


@csrf_exempt
def upload_file(request):
    if request.method == 'POST' and request.FILES['file']:
        file = request.FILES['file']
        fs = django.core.files.storage.FileSystemStorage()
        filename = fs.save(file.name, file)
        uploaded_file_url = fs.url(filename)
        return HttpResponse(uploaded_file_url)


def login(request):
    # 输出数字到控制台
    print(1)  # 或者你可以输出其他数字或者变量

    # 返回一个HttpResponse对象作为响应
    return HttpResponse("Login processed.")


def get_number(request):
    # 假设我们要返回的数字
    number = 42

    # 将数字转换为JSON格式的字符串
    # passwords_json = json.dumps({'number': number})
    passwords_json = {'number': number}

    # 返回HttpResponse，包含JSON数据，并设置内容类型为application/json
    # return HttpResponse(passwords_json, content_type="application/json")
    return JsonResponse(passwords_json)


def getlist(request):
    # 处理请求逻辑，这里简单地返回固定字符串
    print("---")
    data = [
        {'Id': 1, 'Name': "name1"},
        {'Id': 2, 'Name': "name2"},
        {'Id': 3, 'Name': "name3"},
        {'Id': 4, 'Name': "name4"},
        {'Id': 5, 'Name': "name5"},
        {'Id': 6, 'Name': "name6"},
    ]
    data1 = {'res1': data}
    return JsonResponse(data1)
    # return HttpResponse(data)


@csrf_exempt
def upload_image(request):
    if request.method == 'POST' and request.FILES['image']:
        file = request.FILES['image']

        # 获取当前项目的根目录
        project_base_dir = os.path.dirname(os.path.abspath(__file__))

        # 设置Picture文件夹的绝对路径
        picture_folder = os.path.join(project_base_dir, 'Picture')

        # 实例化FileSystemStorage，指定location为Picture文件夹的路径
        fs = FileSystemStorage(location=picture_folder)

        # 文件将被保存在这个Picture文件夹中，使用文件原有的名称
        filename = fs.save(file.name, file)

        # 获取文件的URL
        uploaded_file_url = fs.url(filename)

        # 返回文件的URL作为响应
        return HttpResponse(uploaded_file_url)


# 上传数据的方法，该方法还对tif图像进行的修改
@csrf_exempt
@require_POST  # 这个东西的意思就是只接收post请求
def AllData(request):
    print(1)
    # if request.method == 'POST' and request.FILES:
    #     name = request.POST.get('name')
    #     address = request.POST.get('address')
    #     image_file = request.FILES.get('image')
    #
    #     # # 保存图片到服务器
    #     # project_base_dir = os.path.dirname(os.path.abspath(__file__))
    #     # picture_folder = os.path.join(project_base_dir, 'Picture')
    #     # fs = FileSystemStorage(location=picture_folder)
    #     # filename = fs.save(image_file.name, image_file)
    #     # uploaded_file_url = fs.url(filename)
    #
    #     # 检查图像格式是否为TIF
    #     if image_file.name.lower().endswith('.tif'):
    #
    #         # 创建一个TIF文件夹用于保存原始图片（在不改变图片格式的基础上）供下载使用
    #         tif_folder = 'media/TIF'
    #         if not os.path.exists(tif_folder):
    #             os.makedirs(tif_folder)
    #
    #         # 保存TIF图像到服务器的TIF文件夹中
    #         fs = FileSystemStorage(location=tif_folder)
    #         original_filename = fs.save(image_file.name, image_file)
    #         original_file_url = fs.url(original_filename)
    #
    #         image = Image.open(image_file)
    #         # 为新文件生成一个JPG格式的文件名
    #         jpg_filename = os.path.splitext(image_file.name)[0] + '.jpg'
    #
    #         # 保存图像为JPG格式
    #         image.save(jpg_filename, 'JPEG')
    #
    #         # 使用FileSystemStorage保存JPG图像
    #         fs = FileSystemStorage()
    #         filename = fs.save(jpg_filename, open(jpg_filename, 'rb'))
    #         uploaded_file_url = fs.url(filename)
    #
    #         # 关闭图像对象
    #         image.close()
    #         # 删除临时JPG文件
    #         os.remove(jpg_filename)
    #     else:
    #         # 创建一个TIF（这个TIF文件夹任何形式的图片都可以保存）文件夹用于保存原始图片（在不改变图片格式的基础上）供下载使用
    #         tif_folder = 'media/TIF'
    #         if not os.path.exists(tif_folder):
    #             os.makedirs(tif_folder)
    #
    #         # 保存TIF图像到服务器的TIF文件夹中
    #         fs = FileSystemStorage(location=tif_folder)
    #         original_filename = fs.save(image_file.name, image_file)
    #         original_file_url = fs.url(original_filename)
    #
    #         # 如果不是TIF格式，直接保存原始图像文件
    #         fs = FileSystemStorage()
    #         filename = fs.save(image_file.name, image_file)
    #         uploaded_file_url = fs.url(filename)
    #
    #     print(f"Name: {name}")
    #     print(f"Address: {address}")
    #     print(f"PicName:{image_file}")
    #     # 保存到数据库
    #     user_info = inform.objects.create(
    #         name=name,
    #         address=address,
    #         image=filename,
    #     )
    #
    #     # 返回成功响应
    #     return JsonResponse({'message': '用户添加成功！', 'image_url': uploaded_file_url}, status=201)
    # else:
    #     return JsonResponse({'error': 'Invalid request'}, status=400)




def dataGet(request):
    print(1)
    # # if request.method == 'GET':
    # #     res = PicInformation.objects.all().values('name', 'address', 'image')
    # #     pic_data = list(res)
    # #     print(pic_data)
    # #     return JsonResponse(pic_data, safe=False)
    # if request.method == 'GET':
    #     res = inform.objects.all().values('id', 'name', 'address', 'image')
    #     pic_data = list(res)
    #     for item in pic_data:
    #         # 为图片字段生成完整的URL
    #         item['image'] = request.build_absolute_uri(settings.MEDIA_URL + item['image'])
    #     print(pic_data)
    #     return JsonResponse(pic_data, safe=False)


# 根据名称查询方法
@require_http_methods(["GET"])
@csrf_exempt
def searchData(request):
    print(1)
    # search_query = request.GET.get('search', '')
    # print(search_query)
    # results = inform.objects.filter(name__icontains=search_query)  # 根据名称进行搜索，根据实际情况调整
    # data = list(results.values('id', 'name', 'address', 'image'))  # 仅选择需要的字段
    # pic_data = list(data)
    # print(pic_data)
    # for item in pic_data:
    #     # 为图片字段生成完整的URL
    #     item['image'] = request.build_absolute_uri(settings.MEDIA_URL + item['image'])
    # print(pic_data)
    # return JsonResponse(pic_data, safe=False)


# 影像锐化方法
@csrf_exempt
def sharpen_image(request):
    if request.method == 'POST':
        # 解析前端传来的JSON数据
        data = json.loads(request.body)
        image_url = data.get('image')

        # 下载图片
        response = requests.get(image_url)
        image = Image.open(BytesIO(response.content))

        # 定义原始图片保存的文件夹
        org_folder = 'media/ORG'
        if not os.path.exists(org_folder):
            os.makedirs(org_folder)  # 如果文件夹不存在，则创建

        # 获取原始图片名称
        original_filename = os.path.basename(image_url)
        original_filename_without_ext, ext = os.path.splitext(original_filename)
        # 保存原始图片
        original_file_path = os.path.join(org_folder, original_filename)
        with open(original_file_path, 'wb') as f:
            f.write(response.content)

        # 应用锐化滤镜
        # sharp_image = image.filter(ImageFilter.SHARPEN)
        sharp_image = image.filter(ImageFilter.EDGE_ENHANCE)
        # 定义保存图片的文件夹
        save_folder = 'media/ruiHua'
        if not os.path.exists(save_folder):
            os.makedirs(save_folder)  # 如果文件夹不存在，则创建
        # 存储原始图片的文件
        original_filename = os.path.basename(image_url)
        original_filename_without_ext, ext = os.path.splitext(original_filename)
        filename = f"{original_filename_without_ext}_sharpened.jpg"
        file_path = os.path.join(save_folder, filename)

        # 检查图片模式，如果是RGBA，转换为RGB
        if sharp_image.mode == 'RGBA':
            sharp_image = sharp_image.convert('RGB')

        # 将锐化后的图片保存到服务器，统一使用JPEG格式
        sharp_image.save(file_path, 'JPEG')

        # 将锐化后的图片保存到服务器
        sharp_image.save(file_path)

        # 处理中文名称的图片
        filename_encoded = quote(filename)

        # 构建返回给前端的图片URL
        # sharpened_image_url = f'http://127.0.0.1:8000/{os.path.relpath(file_path, start=os.path.dirname(__file__))}'
        # 返回的是锐化后的图片目录位置
        sharpened_image_url = f'{settings.BASE_URL}{os.path.relpath(os.path.join(save_folder, filename_encoded), start=os.path.dirname(__file__))}'

        # 构建JSON响应
        result = {
            'success': True,
            'sharpenedImage': sharpened_image_url,
        }
        return JsonResponse(result)

    # 如果请求方法不是POST，返回错误信息
    return JsonResponse({'success': False, 'message': 'Bad request'}, status=400)


# 影像增强方法
@csrf_exempt
def enhance_image(request):
    if request.method == 'POST':
        # 解析前端传来的JSON数据
        data = json.loads(request.body)
        image_url = data.get('image')

        # 下载图片
        response = requests.get(image_url)
        image = Image.open(BytesIO(response.content))

        # 定义原始图片保存的文件夹
        org_folder = 'media/ORG'
        if not os.path.exists(org_folder):
            os.makedirs(org_folder)  # 如果文件夹不存在，则创建

        # 获取原始图片名称
        original_filename = os.path.basename(image_url)
        original_filename_without_ext, ext = os.path.splitext(original_filename)
        # 保存原始图片
        original_file_path = os.path.join(org_folder, original_filename)
        with open(original_file_path, 'wb') as f:
            f.write(response.content)

        # 创建Enhance对象
        enhancer = ImageEnhance.Sharpness(image)
        # 增强图像的锐度
        enhanced_image = enhancer.enhance(50.0)  # 这里的参数可以调整，增强程度越大，锐度越高

        # 定义保存图片的文件夹
        save_folder = 'media/enhance'
        if not os.path.exists(save_folder):
            os.makedirs(save_folder)  # 如果文件夹不存在，则创建
        # 存储原始图片的文件
        original_filename = os.path.basename(image_url)
        original_filename_without_ext, ext = os.path.splitext(original_filename)
        filename = f"{original_filename_without_ext}_enhance.jpg"
        file_path = os.path.join(save_folder, filename)

        # 检查图片模式，如果是RGBA，转换为RGB
        if enhanced_image.mode == 'RGBA':
            enhanced_image = enhanced_image.convert('RGB')

        # 将锐化后的图片保存到服务器，统一使用JPEG格式
        enhanced_image.save(file_path, 'JPEG')

        # 将锐化后的图片保存到服务器
        enhanced_image.save(file_path)

        # 处理中文名称的图片
        filename_encoded = quote(filename)

        # 构建返回给前端的图片URL
        # sharpened_image_url = f'http://127.0.0.1:8000/{os.path.relpath(file_path, start=os.path.dirname(__file__))}'
        # 返回的是锐化后的图片目录位置
        enhance_image_url = f'{settings.BASE_URL}{os.path.relpath(os.path.join(save_folder, filename_encoded), start=os.path.dirname(__file__))}'
        print(enhance_image_url)

        # 构建JSON响应
        result = {
            'success': True,
            'enhanceImage': enhance_image_url,
        }
        return JsonResponse(result)

    # 如果请求方法不是POST，返回错误信息
    return JsonResponse({'success': False, 'message': 'Bad request'}, status=400)




# views.py
# 图片下载
@csrf_exempt
def downLoadPic(request):
    # print("MEDIA_URL:"+settings.MEDIA_URL)
    # print("BASE_URL"+settings.BASE_URL)
    # print("MEDIA_ROOT"+settings.MEDIA_ROOT)
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            file_name_without_extension = data.get('imageName')
            print(file_name_without_extension + "666666666666666666")

            tif_folder_path = os.path.join(settings.MEDIA_ROOT, 'TIF')
            # 确保 TIF 文件夹在 MEDIA_ROOT 下存在
            if not os.path.exists(tif_folder_path):
                return JsonResponse({'error': 'TIF folder not found'}, status=404)

            for tif_file in os.listdir(tif_folder_path):
                tif_file_without_extension = os.path.splitext(tif_file)[0]
                if tif_file_without_extension == file_name_without_extension:
                    # 构建完整的媒体文件 URL
                    tif_file_url_path = f"{settings.BASE_URL.rstrip('/')}{settings.MEDIA_URL.rstrip('/')}/TIF/{tif_file}"
                    return JsonResponse({'imageUrl': tif_file_url_path})

            # 如果没有找到文件，返回 404 错误
            return JsonResponse({'error': 'Image not found'}, status=404)

        except Exception as e:
            # 如果有错误发生，打印错误并返回 500 内部服务器错误
            print(e)
            return JsonResponse({'error': 'An error occurred'}, status=500)


# 图片差值
@csrf_exempt
def diffImg(request):
    if request.method == 'POST' and request.FILES:
        # image1 = request.FILES['image1']
        # image2 = request.FILES['image2']
        image1 = request.FILES.get('image1')
        image2 = request.FILES.get('image2')

        # # 使用cv2读取图片
        # img1 = cv2.imread(FileSystemStorage().path(image1))
        # img2 = cv2.imread(FileSystemStorage().path(image2))

        # 使用cv2.imdecode()读取图像数据
        img1_array = np.frombuffer(image1.read(), dtype=np.uint8)
        img1 = cv2.imdecode(img1_array, cv2.IMREAD_COLOR)

        img2_array = np.frombuffer(image2.read(), dtype=np.uint8)
        img2 = cv2.imdecode(img2_array, cv2.IMREAD_COLOR)

        # 确保两张图片都正确读取
        if img1 is None or img2 is None:
            return JsonResponse({'error': 'One or both images failed to load.'}, status=400)

        # 调整图片大小
        img1 = cv2.resize(img1, (img2.shape[1], img2.shape[0]))
        img2 = cv2.resize(img2, (img1.shape[1], img1.shape[0]))

        # 计算差值
        diff = cv2.absdiff(img1, img2)

        # 转换为灰度图
        gray_diff = cv2.cvtColor(diff, cv2.COLOR_BGR2GRAY)
        # 生成灰度图
        _, threshold = cv2.threshold(gray_diff, 10, 100, cv2.THRESH_BINARY)

        # 将图像转换为base64编码
        _, buffer = cv2.imencode('.jpg', threshold)
        base64Image = base64.b64encode(buffer).decode('utf-8')

        return JsonResponse({'image': base64Image})
    else:
        return JsonResponse({'error': 'Invalid request'}, status=400)




@csrf_exempt
def diffImg1(request):
    if request.method == 'POST' and request.FILES:
        image1 = request.FILES.get('image1')
        image2 = request.FILES.get('image2')

        # 读取图片并检查格式
        img1 = cv2.imdecode(np.frombuffer(image1.read(), dtype=np.uint8), cv2.IMREAD_COLOR)
        img2 = cv2.imdecode(np.frombuffer(image2.read(), dtype=np.uint8), cv2.IMREAD_COLOR)

        # 将对比的图转化成相同大小的图
        img1 = cv2.resize(img1, (img2.shape[1], img2.shape[0]))
        img2 = cv2.resize(img2, (img1.shape[1], img1.shape[0]))

        # 确保两张图片都正确读取
        if img1 is None or img2 is None:
            return JsonResponse({'error': 'One or both images failed to load.'}, status=400)

        # 检查图片格式并转换为JPG
        def convert_to_jpg(img, img_name):
            if img_name.split('.')[-1].lower() == 'tif':
                _, buffer = cv2.imencode('.jpg', img)
                img_jpg = base64.b64encode(buffer).decode('utf-8')
                return img_jpg
            else:
                return None

        # 转换图片格式
        img1_jpg_base64 = convert_to_jpg(img1, image1.name)
        img2_jpg_base64 = convert_to_jpg(img2, image2.name)

        # 原始图片的base64编码
        img1_base64 = base64.b64encode(cv2.imencode('.jpg', img1)[1]).decode('utf-8')
        img2_base64 = base64.b64encode(cv2.imencode('.jpg', img2)[1]).decode('utf-8')

        # 差值图的生成逻辑...
        # 假设output_image1和output_image2是经过split_and_predict1处理后的图片
        output_image1 = split_and_predict1(img1)
        output_image2 = split_and_predict1(img2)
        #================================================
        diff = cv2.absdiff(output_image1, output_image2)
        gray_diff = cv2.cvtColor(diff, cv2.COLOR_BGR2GRAY)
        _, threshold = cv2.threshold(gray_diff, 10, 255, cv2.THRESH_BINARY)
        diff_base64 = base64.b64encode(cv2.imencode('.jpg', threshold)[1]).decode('utf-8')

        # 将所有图片的base64编码返回
        return JsonResponse({
            'image1_base64': img1_base64,
            'image2_base64': img2_base64,
            'diff_base64': diff_base64,
            'image1_jpg_base64': img1_jpg_base64,
            'image2_jpg_base64': img2_jpg_base64
        })
    else:
        return JsonResponse({'error': 'Invalid request'}, status=400)


# 在 Django 的 views.py 文件中

@csrf_exempt
def deletePic(request):
    print(1)
    # if request.method == 'DELETE':
    #     try:
    #         data = json.loads(request.body)  # 解析 JSON 请求体
    #         id = data.get('id')  # 从解析后的字典中获取 id，此id不是前端表中id
    #         obj = inform.objects.get(id=id)
    #         obj.delete()
    #         return JsonResponse({'success': True})
    #     except json.JSONDecodeError:
    #         return JsonResponse({'success': False, 'message': 'Invalid JSON'})
    #     except inform.DoesNotExist:
    #         return JsonResponse({'success': False, 'message': 'Record not found'})
    #     except Exception as e:
    #         return JsonResponse({'success': False, 'message': str(e)})




@csrf_exempt
def PicSelect(request):
    if request.method == 'POST':
        # 解析请求数据
        try:
            selection_start = json.loads(request.POST.get('selectionStart'))
            selection_end = json.loads(request.POST.get('selectionEnd'))
            base64_image_data = request.POST.get('image')
            print(selection_start)
            print(selection_end)
        except json.JSONDecodeError as e:
            return JsonResponse({'error': 'Invalid JSON'}, status=400)

        # 将base64解码为图片数据
        try:
            image_data = base64.b64decode(base64_image_data.split(',')[1])
        except Exception as e:
            return JsonResponse({'error': 'Invalid base64 data'}, status=400)

        image_stream = BytesIO(image_data)
        try:
            image = Image.open(image_stream).convert('RGB')  # 转换为RGB模式
        except IOError as e:
            return JsonResponse({'error': 'Image data could not be opened as an image'}, status=400)

        # 创建一个可编辑的图片对象
        drawable = ImageDraw.Draw(image)

        # 将框选区域的像素值设置为黑色
        start_x, start_y = selection_start['x'], selection_start['y']
        end_x, end_y = selection_end['x'], selection_end['y']

        xS = 0
        xE = 0
        yS = 0
        yE = 0
        if start_x < end_x:
            xS = start_x
            xE = end_x
        else:
            xS = end_x
            xE = start_x

        if start_y < end_y:
            yS = start_y
            yE = end_y
        else:
            yS = end_y
            yE = start_y

        print("start_x:  ", start_x, "   start_y:  ", start_y)
        print("end_x:  ", end_x, "   end_y:  ", end_y)
        # drawable.rectangle(((start_x, start_y), (end_x, end_y)), fill=(0, 0, 0))
        drawable.rectangle(((xS, yS), (xE, yE)), fill=(0, 0, 0))
        # drawable.rectangle(((0, 0), (200, 200)), fill=(0, 0, 0))

        # 保存图片到临时目录=============================================================
        temp_dir = 'temp_images'  # 这个目录应该在你的Django项目的根目录下
        if not os.path.exists(temp_dir):
            os.makedirs(temp_dir)
        temp_image_path = os.path.join(temp_dir, 'modified_image.jpg')

        # 将修改后的图片保存到文件系统
        with open(temp_image_path, 'wb') as f:
            image.save(f, format='JPEG')
        # ==============================================================================

        # 将修改后的图片转换为字节流
        image_io_stream = BytesIO()
        image.save(image_io_stream, format='JPEG')
        image_io_stream.seek(0)

        # 将图片字节流转为base64编码
        modified_image_base64 = base64.b64encode(image_io_stream.getvalue()).decode()

        # 构造响应对象
        response_data = {
            # 'modifiedImage': 'data:image/jpeg;base64,' + modified_image_base64
            'modifiedImage': modified_image_base64
        }
        return JsonResponse(response_data)

    else:
        return JsonResponse({'error': 'Request method not supported'}, status=405)

def hello(request):
    return HttpResponse("hello")


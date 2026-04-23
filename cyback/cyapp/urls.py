from django.urls import path, re_path
from .views import *
from cyapp.views import \
    UserupdateData, TparelData, TpareladdData, TpareldeleteData, TparelupdateData, VarietyData, currentUser1Data, \
    getrate_random, \
    VarietyaddData, VarietydeleteData, VarietyupdateData, UsergetData, SumtparelData, TSumdigitalData1, USumdigitalData, \
    login1Data,SerialnumberData,logout1Data,PasswordgetData,MapupdateData, \
login, get_number, getlist, upload_image, AllData, dataGet, searchData, sharpen_image, enhance_image, downLoadPic, diffImg, diffImg1, deletePic, PicSelect, hello
from django.conf.urls.static import static
from django.conf import settings

urlpatterns = [
    path('logout1/', logout1Data, name='logout1Data'),
    path('Mapupdate/', MapupdateData, name='MapupdateDatalist'),
    path('Serialnumber/', SerialnumberData, name='SerialnumberList'),
    path('Passwordget/', PasswordgetData, name='Passwordgetlist'),
    path('add_user_image/', add_user_image, name='add_user_image'),
    path('upload_handle/', upload_handle, name='upload_handle'),
    path('getrate_random/', getrate_random, name='getrate_randoma'),
    path('currentUser1/', currentUser1Data, name='currentUsers'),
    path('login1/', login1Data, name='logins'),

    path('USumdigital/', USumdigitalData, name='usumtdigitals'),
    path('TSumdigital/', TSumdigitalData1, name='tsumtdigitals'),

    path('Sumtparel/', SumtparelData, name='sumtparels'),


    path('Userget/', UsergetData, name='usergets'),
    path('Userquery/', UserqueryData, name='userquerys'),
    # path('Userdelete/', UserdeleteData, name='userdelete'),
    path('Userupdate/', UserupdateData, name='userupdate'),

    path('Userverify/', UserverifyData, name='Userverifys'),
    path('Userverifyadd/', UserverifyaddData, name='Userverifyadd'),
    path('Userverifydelete/', UserverifydeleteData, name='Userverifydelete'),
    path('Userverifyupdate/', UserverifyupdateData, name='Userverifyupdate'),
    path('Userverifyquery/', UserverifyqueryData, name='Userverifyquery'),

    path('Userlog/', UserlogData, name='userlogs'),
    path('Userlogadd/', UserlogaddData, name='userlogadd'),
    path('Userlogdelete/', UserlogdeleteData, name='userlogdelete'),
    path('Userlogupdate/', UserlogupdateData, name='userlogupdate'),
    path('Userlogquery/', UserlogqueryData, name='userlogquery'),

    path('Account/', AccountData, name='accounts'),
    path('Accountadd/', AccountaddData, name='accountadd'),
    path('Accountdelete/', AccountdeleteData, name='accountdelete'),
    path('Accountupdate/', AccountupdateData, name='ccountupdate'),


    path('', TparelData, name='tparels'),
    path('Tparel/', TparelData, name='tparels'),
    path('Tparel2/', Tparel2Data, name='tparel2s'),
    path('Tpareladd/', TpareladdData, name='tpareladd'),
    path('Tpareldelete/', TpareldeleteData, name='tpareldelete'),
    path('Tparelupdate/', TparelupdateData, name='tparelupdate'),
    path('Tparelquery/', TparelqueryData, name='tparelquery'),

    path('Tparellog/', TparellogData, name='tparellogs'),
    path('Tparellogadd/', TparellogaddData, name='tparellogadd'),
    path('Tparellogdelete/', TparellogdeleteData, name='tparellogdelete'),
    path('Tparellogupdate/', TparellogupdateData, name='tparellogupdate'),
    path('Tparellogquery/', TparellogqueryData, name='tparellogquery'),

    path('Variety/', VarietyData, name='varietys'),
    path('Varietyadd/', VarietyaddData, name='varietyadd'),
    path('Varietydelete/', VarietydeleteData, name='varietydelete'),
    path('Varietyupdate/', VarietyupdateData, name='varietyupdate'),

    path('Audit/', AuditData, name='audits'),
    path('Audit1/', Audit1Data, name='audit1s'),
    path('Auditadd/', AuditaddData, name='auditadds'),
    path('Auditadd2/', Auditadd2Data, name='auditadd2s'),

    path('Auditdelete/', AuditdeleteData, name='auditdelete'),
    path('Auditupdate/', AuditupdateData, name='auditupdate'),
    path('Auditquery/', AuditqueryData, name='auditquery'),

    path('Township/', TownshipData, name='townships'),
    path('Townshipquery/', TownshipqueryData, name='townshipquery'),

    path('Prolists/', prosearchData, name='prolists'),
    path('proadd/', proaddData, name='todoadd'),
    path('prodelete/', prodeleteData, name='tododelete'),
    path('proquery/', proqueryData, name='proquery'),
    path('todoedit/', todoeditData, name='todoedit'),
    # path('downdata/', downloadData, name='downdata'),
    path('surveyStatistics/', sumprosearch, name='sumprosearch'),
    path('basicSituationStatistics/', basic_situation_statistics, name='sumprosearch'),
    # ---------------------yang 20241218
    path('map', get_relics, name='map_relics'),
    path('map/search', search_relics, name='search_relics'),
    path('model', get_relics, name='map_relics'),
    path('locate_img', get_map_image, name='get_map_image'),
    # ------------------------------
    path('posts/', postData, name='post-data'),
    path('posts/query/', postQueryData, name='post-query-data'),
    path('posts/add/', postAddData, name='post-add-data'),
    path('posts/delete/', postDeleteData, name='post-delete'),


    # ====================================================================
    # ====================================================================
    # ====================================================================
    # path('admin/', admin.site.urls),
    # path('', login, name='login'),
    path('currentUser1/', login, name='login'),
    path('getnum/', get_number, name='getnum'),
    path('todoLists/', getlist, name='todoLists'),
    # path('upload/', upload_image, name='upload_image'),
    path('upload/', upload_image, name='upload_image'),
    # path('AllData/', AllData, name='AllData'),
    path('dataGet/', dataGet, name='dataGet'),
    # path('getImage/', getImage1, name='getImage'),
    path('AllData/', AllData, name='AllData'),
    path('searchData/', searchData, name='searchData'),
    path('sharpen/', sharpen_image, name='sharpen_image'),
    path('enhance/', enhance_image, name='enhance_image'),
    path('downPic/', downLoadPic, name='downPic'),
    path('deletePic/', deletePic, name='deletePic'),
    # path('diffImg/', diffImg, name='diffImg'),
    path('diffImg/', diffImg1, name='diffImg1'),
    path('PicSelect/', PicSelect, name='PicSelect'),
    path('hello/', hello, name='hello')
]+static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

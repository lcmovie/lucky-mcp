# Lucky 3.0.0 API 目录

共收录 **376** 个由 Lucky 3.0.0 网页前端调用的接口定义。动态路径参数以 `{paramN}` 表示。

状态说明：`frontend-static` 表示已从对应版本前端代码确认；实际实例的模块启用状态和 OpenToken 权限仍需运行时验证。

| 模块 | 数量 |
|---|---:|
| 2fa | 1 |
| about-content | 2 |
| baseconfigure | 2 |
| cloudflared | 1 |
| coraza | 1 |
| cron | 19 |
| ddns | 20 |
| ddnstasklist | 1 |
| docker | 7 |
| frontend-preferences | 1 |
| frontendcontroll | 1 |
| ftpserver | 5 |
| iconlib | 8 |
| info | 1 |
| ipdb | 12 |
| ipfliter | 27 |
| ipregtest | 1 |
| local-path-browser | 5 |
| login | 2 |
| LoginPageConfig | 1 |
| logout | 1 |
| logs | 1 |
| logscenter | 20 |
| lucky | 1 |
| modules | 6 |
| netinterfaces | 1 |
| oauth | 3 |
| officialwebsiteaddresslist | 1 |
| password | 1 |
| portforward | 10 |
| portforwards | 1 |
| portforwards_lite | 1 |
| rclone | 1 |
| reboot_program | 1 |
| restoreconfigureconfirm | 1 |
| security-groups | 16 |
| ssl | 16 |
| status | 8 |
| storagemanagement | 11 |
| stun | 6 |
| stunrule | 5 |
| stunrulelist | 1 |
| stunrulelist_lite | 1 |
| thirdPartyAuthManager | 10 |
| twofapassword | 1 |
| update | 2 |
| v2l | 1 |
| version | 1 |
| webdav | 5 |
| webservice | 71 |
| webterminal | 38 |
| wol | 15 |

## 2fa

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| PUT | `/api/2fa/setting` | write | json | json | `lucky_index-KQETldSf.js` |

## about-content

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/about-content` | read | json | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/about-content` | write | json | json | `lucky_index-KQETldSf.js` |

## baseconfigure

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/baseconfigure` | read | json | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/baseconfigure` | write | json | json | `lucky_index-KQETldSf.js` |

## cloudflared

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/cloudflared/list` | read | none-or-query | json | `lucky_panel-CJf3k7Hq.js` |

## coraza

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/coraza/instancelist` | read | none-or-query | json | `lucky_panel-CGQRtSVW.js` |

## cron

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/cron/dojobs` | write | json | json | `lucky_panel-CJf3k7Hq.js` |
| GET | `/api/cron/enable` | write | json | json | `lucky_panel-CJf3k7Hq.js` |
| GET | `/api/cron/expressioncheck` | read | none-or-query | json | `lucky_panel-CJf3k7Hq.js` |
| DELETE | `/api/cron/groups` | delete | json | json | `lucky_panel-CJf3k7Hq.js` |
| GET | `/api/cron/groups` | read | json | json | `lucky_panel-CJf3k7Hq.js` |
| POST | `/api/cron/groups` | write | json | json | `lucky_panel-CJf3k7Hq.js` |
| PUT | `/api/cron/groups` | write | json | json | `lucky_panel-CJf3k7Hq.js` |
| PUT | `/api/cron/groups/collapsed` | write | json | json | `lucky_panel-CJf3k7Hq.js` |
| GET | `/api/cron/groups/collapsed/states` | read | json | json | `lucky_panel-CJf3k7Hq.js` |
| PUT | `/api/cron/groups/orderadjustment` | write | json | json | `lucky_panel-CJf3k7Hq.js` |
| GET | `/api/cron/groups/taskcount` | read | json | json | `lucky_panel-CJf3k7Hq.js` |
| POST | `/api/cron/jobs/trigger` | write | json | json | `lucky_panel-CJf3k7Hq.js` |
| GET | `/api/cron/lastlogs` | read | json | json | `lucky_panel-CJf3k7Hq.js` |
| DELETE | `/api/cron/list` | delete | json | json | `lucky_panel-CJf3k7Hq.js` |
| GET | `/api/cron/list` | read | json | json | `lucky_panel-CJf3k7Hq.js` |
| POST | `/api/cron/list` | write | json | json | `lucky_panel-CJf3k7Hq.js` |
| PUT | `/api/cron/list` | write | json | json | `lucky_panel-CJf3k7Hq.js` |
| GET | `/api/cron/logs` | read | json | json | `lucky_panel-CJf3k7Hq.js` |
| PUT | `/api/cron/taskgrouporderupdate` | write | json | json | `lucky_panel-CJf3k7Hq.js` |

## ddns

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| DELETE | `/api/ddns` | delete | none-or-query | json | `lucky_ddns-XpVmfqJK.js` |
| POST | `/api/ddns` | write | json | json | `lucky_ddns-XpVmfqJK.js` |
| PUT | `/api/ddns` | write | json | json | `lucky_ddns-XpVmfqJK.js` |
| DELETE | `/api/ddns/{param1}/{param2}` | delete | json | json | `lucky_ddns-XpVmfqJK.js` |
| PUT | `/api/ddns/{param1}/{param2}/option/{param3}` | write | none-or-query | json | `lucky_ddns-XpVmfqJK.js` |
| GET | `/api/ddns/configure` | read | json | json | `lucky_ddns-XpVmfqJK.js` |
| PUT | `/api/ddns/configure` | write | json | json | `lucky_ddns-XpVmfqJK.js` |
| GET | `/api/ddns/credential-sources` | read | none-or-query | json | `lucky_ddns-XpVmfqJK.js` |
| GET | `/api/ddns/enable` | write | json | json | `lucky_ddns-XpVmfqJK.js` |
| GET | `/api/ddns/expanded` | read | json | json | `lucky_ddns-XpVmfqJK.js` |
| GET | `/api/ddns/getipfromcmdtest` | read | json | json | `lucky_ddns-XpVmfqJK.js` |
| GET | `/api/ddns/ipsectionexpanded` | read | json | json | `lucky_ddns-XpVmfqJK.js` |
| GET | `/api/ddns/lastlogs` | read | json | json | `lucky_ddns-XpVmfqJK.js` |
| GET | `/api/ddns/logs` | read | json | json | `lucky_ddns-XpVmfqJK.js` |
| GET | `/api/ddns/manualSync/{param1}` | write | none-or-query | json | `lucky_ddns-XpVmfqJK.js` |
| GET | `/api/ddns/odhcpdclients` | read | json | json | `lucky_ddns-XpVmfqJK.js` |
| PUT | `/api/ddns/recordOrderadjustment/{param1}` | write | json | json | `lucky_ddns-XpVmfqJK.js` |
| GET | `/api/ddns/task/{param1}` | read | json | json | `lucky_ddns-XpVmfqJK.js` |
| PUT | `/api/ddns/taskorderadjustment` | write | json | json | `lucky_ddns-XpVmfqJK.js` |
| POST | `/api/ddns/webhooktest` | write | json | json | `lucky_ddns-XpVmfqJK.js` |

## ddnstasklist

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/ddnstasklist` | read | none-or-query | json | `lucky_ddns-XpVmfqJK.js` |

## docker

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/docker/compose/containers-for-cron` | read | none-or-query | json | `lucky_docker-CqAby8cy.js` |
| GET | `/api/docker/compose/projects` | read | none-or-query | json | `lucky_docker-CqAby8cy.js` |
| GET | `/api/docker/container-groups` | read | none-or-query | json | `lucky_docker-CqAby8cy.js` |
| GET | `/api/docker/containers` | read | none-or-query | json | `lucky_docker-CqAby8cy.js` |
| GET | `/api/docker/images` | read | none-or-query | json | `lucky_docker-CqAby8cy.js` |
| GET | `/api/docker/images/containers` | read | none-or-query | json | `lucky_docker-CqAby8cy.js` |
| GET | `/api/docker/volumes` | read | none-or-query | json | `lucky_docker-CqAby8cy.js` |

## frontend-preferences

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| PUT | `/api/frontend-preferences` | write | json | json | `lucky_index-KQETldSf.js` |

## frontendcontroll

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/frontendcontroll` | read | json | json | `lucky_index-KQETldSf.js` |

## ftpserver

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/ftpserver/configure` | read | json | json | `lucky_panel-B0VeU979.js` |
| PUT | `/api/ftpserver/configure` | write | json | json | `lucky_panel-B0VeU979.js` |
| GET | `/api/ftpserver/lastlogs` | read | none-or-query | json | `lucky_panel-B0VeU979.js` |
| GET | `/api/ftpserver/logs` | read | none-or-query | json | `lucky_panel-B0VeU979.js` |
| GET | `/api/ftpserver/status` | read | json | json | `lucky_panel-B0VeU979.js` |

## iconlib

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/iconlib/icons` | read | none-or-query | json | `lucky_index-KQETldSf.js` |
| GET | `/api/iconlib/logs` | read | none-or-query | json | `lucky_index-KQETldSf.js` |
| GET | `/api/iconlib/search` | read | none-or-query | json | `lucky_index-KQETldSf.js` |
| GET | `/api/iconlib/sources` | read | json | json | `lucky_index-KQETldSf.js` |
| POST | `/api/iconlib/sources` | write | json | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/iconlib/sources` | write | json | json | `lucky_index-KQETldSf.js` |
| DELETE | `/api/iconlib/sources/{param1}` | delete | none-or-query | json | `lucky_index-KQETldSf.js` |
| GET | `/api/iconlib/sources/{param1}/enable/{param2}` | write | none-or-query | json | `lucky_index-KQETldSf.js` |

## info

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/info` | read | json | json | `lucky_index-KQETldSf.js` |

## ipdb

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/ipdb/avalidDBFiles` | read | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/ipdb/configure` | read | json | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/ipdb/configure` | write | json | json | `lucky_index-KQETldSf.js` |
| DELETE | `/api/ipdb/dbfile` | delete | json | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/ipdb/instanceorderadjustment` | write | json | json | `lucky_index-KQETldSf.js` |
| DELETE | `/api/ipdb/item` | delete | json | json | `lucky_index-KQETldSf.js` |
| POST | `/api/ipdb/item` | write | json | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/ipdb/item` | write | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/ipdb/item/{param1}/{param2}` | read | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/ipdb/items` | read | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/ipdb/logs` | read | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/ipdb/query` | read | json | json | `lucky_index-KQETldSf.js` |

## ipfliter

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/ipfliter/autorecordipconf` | read | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| PUT | `/api/ipfliter/autorecordipconf` | write | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| GET | `/api/ipfliter/list` | read | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| DELETE | `/api/ipfliter/list/{param1}` | delete | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| GET | `/api/ipfliter/list/{param1}` | read | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| POST | `/api/ipfliter/list/{param1}` | write | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| DELETE | `/api/ipfliter/list/{param1}/{param2}` | delete | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| GET | `/api/ipfliter/list/{param1}/{param2}` | read | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| PUT | `/api/ipfliter/list/{param1}/{param2}` | write | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| GET | `/api/ipfliter/list/{param1}/{param2}/{param3}` | read | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| POST | `/api/ipfliter/list/{param1}/{param2}/match` | write | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| GET | `/api/ipfliter/list/subrulelist/{param1}` | read | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| PUT | `/api/ipfliter/list/subrulelist/order/{param1}` | write | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| GET | `/api/ipfliter/listlite` | read | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| GET | `/api/ipfliter/oneclickrecord` | read | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| GET | `/api/ipfliter/porttrap/blockedips` | read | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| DELETE | `/api/ipfliter/porttrap/blockedips/{param1}` | delete | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| POST | `/api/ipfliter/porttrap/blockedips/batch-delete` | write | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| POST | `/api/ipfliter/porttrap/blockedips/clear` | delete | none-or-query | json | `lucky_ipfilter-DZi2C0Sc.js` |
| GET | `/api/ipfliter/porttrap/blockedips/export` | read | none-or-query | json | `lucky_ipfilter-DZi2C0Sc.js` |
| POST | `/api/ipfliter/porttrap/blockedips/refresh-ipinfo` | write | none-or-query | json | `lucky_ipfilter-DZi2C0Sc.js` |
| GET | `/api/ipfliter/porttrap/blockedips/search` | read | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| GET | `/api/ipfliter/porttrap/logs` | read | none-or-query | json | `lucky_ipfilter-DZi2C0Sc.js` |
| GET | `/api/ipfliter/porttrap/stats` | read | none-or-query | json | `lucky_ipfilter-DZi2C0Sc.js` |
| POST | `/api/ipfliter/porttrap/stats/reset` | write | none-or-query | json | `lucky_ipfilter-DZi2C0Sc.js` |
| GET | `/api/ipfliter/porttrapconf` | read | json | json | `lucky_ipfilter-DZi2C0Sc.js` |
| PUT | `/api/ipfliter/porttrapconf` | write | json | json | `lucky_ipfilter-DZi2C0Sc.js` |

## ipregtest

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/ipregtest` | read | json | json | `lucky_index-KQETldSf.js` |

## local-path-browser

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/local-path-browser/list` | read | json | json | `lucky_LocalPathPicker-BZI2t4-J.js` |
| POST | `/api/local-path-browser/mkdir` | write | json | json | `lucky_LocalPathPicker-BZI2t4-J.js` |
| DELETE | `/api/local-path-browser/path` | delete | json | json | `lucky_LocalPathPicker-BZI2t4-J.js` |
| PUT | `/api/local-path-browser/rename` | write | json | json | `lucky_LocalPathPicker-BZI2t4-J.js` |
| GET | `/api/local-path-browser/roots` | read | json | json | `lucky_LocalPathPicker-BZI2t4-J.js` |

## login

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| POST | `/api/login` | write | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/login/challenge` | read | json | json | `lucky_index-KQETldSf.js` |

## LoginPageConfig

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/LoginPageConfig` | read | json | json | `lucky_index-KQETldSf.js` |

## logout

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| PUT | `/api/logout` | write | json | json | `lucky_index-KQETldSf.js` |

## logs

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/logs` | read | json | json | `lucky_index-KQETldSf.js` |

## logscenter

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| POST | `/api/logscenter/backup/export` | write | multipart | json | `lucky_index-KQETldSf.js` |
| POST | `/api/logscenter/backup/import` | write | multipart | json | `lucky_index-KQETldSf.js` |
| DELETE | `/api/logscenter/backup/jobs/{param1}` | delete | none-or-query | json | `lucky_index-KQETldSf.js` |
| GET | `/api/logscenter/backup/jobs/{param1}` | read | none-or-query | json | `lucky_index-KQETldSf.js` |
| GET | `/api/logscenter/backup/jobs/{param1}/download` | read | none-or-query | binary | `lucky_index-KQETldSf.js` |
| POST | `/api/logscenter/cleanup` | delete | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/logscenter/config` | read | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/logscenter/export` | read | none-or-query | binary | `lucky_index-KQETldSf.js` |
| DELETE | `/api/logscenter/local-path-files` | delete | multipart | json | `lucky_index-KQETldSf.js` |
| GET | `/api/logscenter/locations` | read | json | json | `lucky_index-KQETldSf.js` |
| POST | `/api/logscenter/locations` | write | json | json | `lucky_index-KQETldSf.js` |
| DELETE | `/api/logscenter/locations/{param1}` | delete | json | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/logscenter/locations/{param1}` | write | json | json | `lucky_index-KQETldSf.js` |
| POST | `/api/logscenter/locations/validate` | write | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/logscenter/query` | read | multipart | json | `lucky_index-KQETldSf.js` |
| GET | `/api/logscenter/stats` | read | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/logscenter/stream` | read | json | json | `lucky_index-KQETldSf.js` |
| DELETE | `/api/logscenter/stream/local-files` | delete | json | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/logscenter/stream/settings` | write | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/logscenter/streams` | read | json | json | `lucky_index-KQETldSf.js` |

## lucky

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| PUT | `/api/lucky/service` | write | json | json | `lucky_index-KQETldSf.js` |

## modules

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/modules/{param1}/2fa/config` | read | json | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/modules/{param1}/2fa/config` | write | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/modules/{param1}/2fa/status` | read | json | json | `lucky_index-KQETldSf.js` |
| POST | `/api/modules/{param1}/verify2fa` | write | json | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/modules/hidden` | write | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/modules/list` | read | json | json | `lucky_index-KQETldSf.js` |

## netinterfaces

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/netinterfaces` | read | json | json | `lucky_index-KQETldSf.js` |

## oauth

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| POST | `/api/oauth/login` | write | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/oauth/status` | read | none-or-query | json | `lucky_index-KQETldSf.js` |
| GET | `/api/oauth/userinfo` | read | none-or-query | json | `lucky_index-KQETldSf.js` |

## officialwebsiteaddresslist

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/officialwebsiteaddresslist` | read | json | json | `lucky_index-KQETldSf.js` |

## password

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| PUT | `/api/password/verify` | write | json | json | `lucky_index-KQETldSf.js` |

## portforward

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| DELETE | `/api/portforward` | delete | json | json | `lucky_portforward-Kc_7Bozw.js` |
| POST | `/api/portforward` | write | json | json | `lucky_portforward-Kc_7Bozw.js` |
| PUT | `/api/portforward` | write | json | json | `lucky_portforward-Kc_7Bozw.js` |
| GET | `/api/portforward/{param1}` | read | json | json | `lucky_portforward-Kc_7Bozw.js` |
| GET | `/api/portforward/{param1}/lastlogs` | read | json | json | `lucky_portforward-Kc_7Bozw.js` |
| GET | `/api/portforward/{param1}/logs` | read | json | json | `lucky_portforward-Kc_7Bozw.js` |
| GET | `/api/portforward/configure` | read | json | json | `lucky_portforward-Kc_7Bozw.js` |
| PUT | `/api/portforward/configure` | write | json | json | `lucky_portforward-Kc_7Bozw.js` |
| GET | `/api/portforward/enable` | write | json | json | `lucky_portforward-Kc_7Bozw.js` |
| PUT | `/api/portforward/ruleorderadjustment` | write | json | json | `lucky_portforward-Kc_7Bozw.js` |

## portforwards

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/portforwards` | read | json | json | `lucky_portforward-Kc_7Bozw.js` |

## portforwards_lite

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/portforwards_lite` | read | json | json | `lucky_portforward-Kc_7Bozw.js` |

## rclone

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/rclone/remotelistlite` | read | none-or-query | json | `lucky_rclone-C0k-wKMr.js` |

## reboot_program

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/reboot_program` | read | json | json | `lucky_index-KQETldSf.js` |

## restoreconfigureconfirm

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/restoreconfigureconfirm` | read | json | json | `lucky_index-KQETldSf.js` |

## security-groups

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/security-groups` | read | json | json | `lucky_securitygroups-BK11CABF.js` |
| POST | `/api/security-groups` | write | json | json | `lucky_securitygroups-BK11CABF.js` |
| DELETE | `/api/security-groups/{param1}` | delete | json | json | `lucky_securitygroups-BK11CABF.js` |
| PUT | `/api/security-groups/{param1}` | write | json | json | `lucky_securitygroups-BK11CABF.js` |
| GET | `/api/security-groups/grants` | read | json | json | `lucky_securitygroups-BK11CABF.js` |
| DELETE | `/api/security-groups/grants/{param1}` | delete | json | json | `lucky_securitygroups-BK11CABF.js` |
| POST | `/api/security-groups/grants/delete` | delete | json | json | `lucky_securitygroups-BK11CABF.js` |
| GET | `/api/security-groups/lite` | read | json | json | `lucky_securitygroups-BK11CABF.js` |
| GET | `/api/security-groups/oauth-users` | read | json | json | `lucky_securitygroups-BK11CABF.js` |
| POST | `/api/security-groups/oauth-users` | write | json | json | `lucky_securitygroups-BK11CABF.js` |
| DELETE | `/api/security-groups/oauth-users/{param1}` | delete | json | json | `lucky_securitygroups-BK11CABF.js` |
| PUT | `/api/security-groups/oauth-users/{param1}` | write | json | json | `lucky_securitygroups-BK11CABF.js` |
| GET | `/api/security-groups/users` | read | json | json | `lucky_securitygroups-BK11CABF.js` |
| POST | `/api/security-groups/users` | write | json | json | `lucky_securitygroups-BK11CABF.js` |
| DELETE | `/api/security-groups/users/{param1}` | delete | json | json | `lucky_securitygroups-BK11CABF.js` |
| PUT | `/api/security-groups/users/{param1}` | write | json | json | `lucky_securitygroups-BK11CABF.js` |

## ssl

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| DELETE | `/api/ssl` | delete | json | json | `lucky_dnsCredentialSources--4Nxxo2X.js` |
| GET | `/api/ssl` | read | none-or-query | json | `lucky_dnsCredentialSources--4Nxxo2X.js` |
| POST | `/api/ssl` | write | json | json | `lucky_dnsCredentialSources--4Nxxo2X.js` |
| PUT | `/api/ssl` | write | json | json | `lucky_dnsCredentialSources--4Nxxo2X.js` |
| GET | `/api/ssl/{param1}` | read | json | json | `lucky_dnsCredentialSources--4Nxxo2X.js` |
| PUT | `/api/ssl/{param1}` | write | none-or-query | json | `lucky_dnsCredentialSources--4Nxxo2X.js` |
| DELETE | `/api/ssl/{param1}/acmecancel` | delete | none-or-query | json | `lucky_dnsCredentialSources--4Nxxo2X.js` |
| GET | `/api/ssl/credential-sources` | read | json | json | `lucky_dnsCredentialSources--4Nxxo2X.js` |
| PUT | `/api/ssl/flush` | write | json | json | `lucky_dnsCredentialSources--4Nxxo2X.js` |
| GET | `/api/ssl/lastlogs` | read | json | json | `lucky_dnsCredentialSources--4Nxxo2X.js` |
| GET | `/api/ssl/logs` | read | json | json | `lucky_dnsCredentialSources--4Nxxo2X.js` |
| GET | `/api/ssl/manualsync/{param1}` | write | json | json | `lucky_dnsCredentialSources--4Nxxo2X.js` |
| GET | `/api/ssl/setting` | read | json | json | `lucky_dnsCredentialSources--4Nxxo2X.js` |
| PUT | `/api/ssl/setting` | write | json | json | `lucky_dnsCredentialSources--4Nxxo2X.js` |
| PUT | `/api/ssl/sslorderadjustment` | write | json | json | `lucky_dnsCredentialSources--4Nxxo2X.js` |
| GET | `/api/ssl/syncclients` | read | json | json | `lucky_dnsCredentialSources--4Nxxo2X.js` |

## status

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/status/history` | read | json | json | `lucky_index-KQETldSf.js` |
| POST | `/api/status/history/clear` | delete | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/status/history/meta` | read | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/status/host-connections` | read | json | json | `lucky_Status-C1G1v0wd.js` |
| GET | `/api/status/host-overview` | read | json | json | `lucky_Status-C1G1v0wd.js` |
| POST | `/api/status/host-process-kill` | write | json | json | `lucky_Status-C1G1v0wd.js` |
| GET | `/api/status/host-processes` | read | json | json | `lucky_Status-C1G1v0wd.js` |
| GET | `/api/status/module-overview` | read | json | json | `lucky_index-KQETldSf.js` |

## storagemanagement

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/storagemanagement/aliyunpan_auth` | read | json | json | `lucky_storagemanagement-RIfhmQU4.js` |
| GET | `/api/storagemanagement/aliyunpan_auth_check/{param1}` | read | json | json | `lucky_storagemanagement-RIfhmQU4.js` |
| GET | `/api/storagemanagement/enable` | write | json | json | `lucky_storagemanagement-RIfhmQU4.js` |
| PUT | `/api/storagemanagement/itemorderadjustment` | write | json | json | `lucky_storagemanagement-RIfhmQU4.js` |
| GET | `/api/storagemanagement/lastlogs` | read | json | json | `lucky_storagemanagement-RIfhmQU4.js` |
| DELETE | `/api/storagemanagement/list` | delete | json | json | `lucky_storagemanagement-RIfhmQU4.js` |
| GET | `/api/storagemanagement/list` | read | json | json | `lucky_storagemanagement-RIfhmQU4.js` |
| POST | `/api/storagemanagement/list` | write | json | json | `lucky_storagemanagement-RIfhmQU4.js` |
| PUT | `/api/storagemanagement/list` | write | json | json | `lucky_storagemanagement-RIfhmQU4.js` |
| GET | `/api/storagemanagement/litelist` | read | json | json | `lucky_storagemanagement-RIfhmQU4.js` |
| GET | `/api/storagemanagement/logs` | read | json | json | `lucky_storagemanagement-RIfhmQU4.js` |

## stun

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/stun/{param1}` | read | json | json | `lucky_stun-CcLW8owm.js` |
| GET | `/api/stun/{param1}/lastlogs` | read | json | json | `lucky_stun-CcLW8owm.js` |
| GET | `/api/stun/{param1}/logs` | read | json | json | `lucky_stun-CcLW8owm.js` |
| GET | `/api/stun/configure` | read | json | json | `lucky_stun-CcLW8owm.js` |
| PUT | `/api/stun/configure` | write | json | json | `lucky_stun-CcLW8owm.js` |
| PUT | `/api/stun/ruleorderadjustment` | write | json | json | `lucky_stun-CcLW8owm.js` |

## stunrule

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| DELETE | `/api/stunrule` | delete | json | json | `lucky_stun-CcLW8owm.js` |
| POST | `/api/stunrule` | write | json | json | `lucky_stun-CcLW8owm.js` |
| PUT | `/api/stunrule` | write | json | json | `lucky_stun-CcLW8owm.js` |
| GET | `/api/stunrule/enable` | write | json | json | `lucky_stun-CcLW8owm.js` |
| POST | `/api/stunrule/webhooktest` | write | json | json | `lucky_stun-CcLW8owm.js` |

## stunrulelist

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/stunrulelist` | read | json | json | `lucky_stun-CcLW8owm.js` |

## stunrulelist_lite

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/stunrulelist_lite` | read | json | json | `lucky_stun-CcLW8owm.js` |

## thirdPartyAuthManager

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/thirdPartyAuthManager/config` | read | json | json | `lucky_thirdPartyAuthManager-DgGoj9BI.js` |
| PUT | `/api/thirdPartyAuthManager/config` | write | json | json | `lucky_thirdPartyAuthManager-DgGoj9BI.js` |
| GET | `/api/thirdPartyAuthManager/list` | read | json | json | `lucky_thirdPartyAuthManager-DgGoj9BI.js` |
| POST | `/api/thirdPartyAuthManager/list` | write | json | json | `lucky_thirdPartyAuthManager-DgGoj9BI.js` |
| PUT | `/api/thirdPartyAuthManager/list` | write | json | json | `lucky_thirdPartyAuthManager-DgGoj9BI.js` |
| DELETE | `/api/thirdPartyAuthManager/list/{param1}` | delete | json | json | `lucky_thirdPartyAuthManager-DgGoj9BI.js` |
| GET | `/api/thirdPartyAuthManager/list/{param1}` | read | json | json | `lucky_thirdPartyAuthManager-DgGoj9BI.js` |
| GET | `/api/thirdPartyAuthManager/list/{param1}/{param2}` | read | json | json | `lucky_thirdPartyAuthManager-DgGoj9BI.js` |
| GET | `/api/thirdPartyAuthManager/logs` | read | json | json | `lucky_thirdPartyAuthManager-DgGoj9BI.js` |
| PUT | `/api/thirdPartyAuthManager/orderadjustment` | write | json | json | `lucky_thirdPartyAuthManager-DgGoj9BI.js` |

## twofapassword

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/twofapassword` | read | json | json | `lucky_index-KQETldSf.js` |

## update

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/update/cancel` | delete | json | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/update/comfire` | write | json | json | `lucky_index-KQETldSf.js` |

## v2l

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| POST | `/api/v2l` | write | json | json | `lucky_index-KQETldSf.js` |

## version

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/version` | read | json | json | `lucky_index-KQETldSf.js` |

## webdav

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/webdav/configure` | read | json | json | `lucky_panel-DErQB9dZ.js` |
| PUT | `/api/webdav/configure` | write | json | json | `lucky_panel-DErQB9dZ.js` |
| GET | `/api/webdav/lastlogs` | read | none-or-query | json | `lucky_panel-DErQB9dZ.js` |
| GET | `/api/webdav/logs` | read | none-or-query | json | `lucky_panel-DErQB9dZ.js` |
| GET | `/api/webdav/status` | read | json | json | `lucky_panel-DErQB9dZ.js` |

## webservice

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/webservice/{param1}/{param2}/accessdetail` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/{param1}/{param2}/corazalogs` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/{param1}/{param2}/lastlogs` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/{param1}/{param2}/logs` | read | none-or-query | json | `lucky_reverseproxy-DztKpaDU.js` |
| DELETE | `/api/webservice/{param1}/{param2}/updatefolder/cancel/{param3}` | delete | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| POST | `/api/webservice/{param1}/{param2}/updatefolder/confirm` | write | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| POST | `/api/webservice/{param1}/{param2}/updatefolder/upload` | write | multipart | json | `lucky_reverseproxy-DztKpaDU.js` |
| DELETE | `/api/webservice/{param1}/disconnect/{param2}` | delete | multipart | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/{param1}/httpserver/logs` | read | multipart | json | `lucky_reverseproxy-DztKpaDU.js` |
| PUT | `/api/webservice/{param1}/subrulegrouporderupdate` | write | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| POST | `/api/webservice/cgi` | write | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| DELETE | `/api/webservice/cgi/{param1}` | delete | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| PUT | `/api/webservice/cgi/{param1}` | write | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| PUT | `/api/webservice/cgi/{param1}/{param2}` | write | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/cgi/list` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/discovery/active` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| POST | `/api/webservice/discovery/cancel` | delete | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/discovery/latest` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| POST | `/api/webservice/discovery/start` | write | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/discovery/status/{param1}` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/frontend-state` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| PUT | `/api/webservice/frontend-state` | write | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| DELETE | `/api/webservice/groups` | delete | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/groups` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| POST | `/api/webservice/groups` | write | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| PUT | `/api/webservice/groups` | write | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| PUT | `/api/webservice/groups/orderadjustment` | write | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/groups/subrulecount` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/lastlogs` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| POST | `/api/webservice/lightpanel/configtemplate` | write | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/logs` | read | none-or-query | json | `lucky_reverseproxy-DztKpaDU.js` |
| DELETE | `/api/webservice/rule/{param1}` | delete | none-or-query | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/rule/{param1}` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| PUT | `/api/webservice/rule/{param1}` | write | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/rule/{param1}/{param2}/{param3}` | read | none-or-query | json | `lucky_reverseproxy-DztKpaDU.js` |
| PUT | `/api/webservice/ruleorderadjustment` | write | multipart | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/rules` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| POST | `/api/webservice/rules` | write | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/rules_lite` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/settings` | read | json | binary | `lucky_reverseproxy-DztKpaDU.js` |
| PUT | `/api/webservice/settings` | write | multipart | binary | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/statistics/capabilities` | read | multipart | binary | `lucky_reverseproxy-DztKpaDU.js` |
| POST | `/api/webservice/statistics/clear` | delete | multipart | binary | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/statistics/daily` | read | none-or-query | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/statistics/events` | read | none-or-query | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/statistics/export` | read | multipart | binary | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/statistics/geo/aggregate` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| POST | `/api/webservice/statistics/geo/rebuild` | write | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| POST | `/api/webservice/statistics/geo/rebuild/cancel` | delete | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/statistics/geo/rebuild/status` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/statistics/history` | read | none-or-query | json | `lucky_reverseproxy-DztKpaDU.js` |
| POST | `/api/webservice/statistics/import` | write | multipart | json | `lucky_reverseproxy-DztKpaDU.js` |
| POST | `/api/webservice/statistics/import/cancel` | delete | none-or-query | json | `lucky_reverseproxy-DztKpaDU.js` |
| POST | `/api/webservice/statistics/import/start` | write | multipart | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/statistics/import/status` | read | none-or-query | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/statistics/ip-info-refresh` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| POST | `/api/webservice/statistics/ip-info-refresh` | write | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| POST | `/api/webservice/statistics/ip-info-refresh/cancel` | delete | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/statistics/ip-profile` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/statistics/meta` | read | multipart | binary | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/statistics/rankings` | read | none-or-query | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/statistics/realtime` | read | none-or-query | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/statistics/recent-ips` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/statistics/recent-ips/visits` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/statistics/summary` | read | none-or-query | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/statistics/waf/events` | read | none-or-query | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/statistics/waf/summary` | read | none-or-query | json | `lucky_reverseproxy-DztKpaDU.js` |
| GET | `/api/webservice/webauth/sessions` | read | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| DELETE | `/api/webservice/webauth/sessions/{param1}` | delete | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| POST | `/api/webservice/webauth/sessions/clear-subrule` | write | json | json | `lucky_reverseproxy-DztKpaDU.js` |
| POST | `/api/webservice/webauth/sessions/delete` | delete | json | json | `lucky_reverseproxy-DztKpaDU.js` |

## webterminal

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/webterminal/config` | read | json | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/webterminal/config` | write | multipart | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/webterminal/connectionorderadjustment` | write | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/webterminal/connections` | read | json | json | `lucky_index-KQETldSf.js` |
| POST | `/api/webterminal/connections` | write | json | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/webterminal/connections` | write | json | json | `lucky_index-KQETldSf.js` |
| DELETE | `/api/webterminal/connections/{param1}` | delete | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/webterminal/connections/{param1}` | read | json | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/webterminal/connections/{param1}/quickaccess` | write | json | json | `lucky_index-KQETldSf.js` |
| DELETE | `/api/webterminal/connections/{param1}/ssh-host-key` | delete | json | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/webterminal/connections/{param1}/ssh-host-key` | write | json | json | `lucky_index-KQETldSf.js` |
| POST | `/api/webterminal/connections/test` | write | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/webterminal/globalshortcuts` | read | multipart | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/webterminal/globalshortcuts` | write | multipart | json | `lucky_index-KQETldSf.js` |
| GET | `/api/webterminal/logs` | read | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/webterminal/sessions` | read | json | json | `lucky_index-KQETldSf.js` |
| DELETE | `/api/webterminal/sessions/{param1}` | delete | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/webterminal/sessions/{param1}` | read | json | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/webterminal/sessions/{param1}/remark` | write | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/webterminal/sessions/{param1}/stats` | read | json | json | `lucky_index-KQETldSf.js` |
| POST | `/api/webterminal/sftp/{param1}/chmod` | write | json | json | `lucky_index-KQETldSf.js` |
| POST | `/api/webterminal/sftp/{param1}/compress` | write | json | json | `lucky_index-KQETldSf.js` |
| POST | `/api/webterminal/sftp/{param1}/copy` | write | json | json | `lucky_index-KQETldSf.js` |
| POST | `/api/webterminal/sftp/{param1}/decompress` | write | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/webterminal/sftp/{param1}/list` | read | multipart | json | `lucky_index-KQETldSf.js` |
| POST | `/api/webterminal/sftp/{param1}/mkdir` | write | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/webterminal/sftp/{param1}/preview-archive` | read | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/webterminal/sftp/{param1}/read` | read | json | json | `lucky_index-KQETldSf.js` |
| DELETE | `/api/webterminal/sftp/{param1}/remove` | delete | json | json | `lucky_index-KQETldSf.js` |
| POST | `/api/webterminal/sftp/{param1}/rename` | write | json | json | `lucky_index-KQETldSf.js` |
| POST | `/api/webterminal/sftp/{param1}/touch` | write | json | json | `lucky_index-KQETldSf.js` |
| POST | `/api/webterminal/sftp/{param1}/upload` | write | multipart | json | `lucky_index-KQETldSf.js` |
| POST | `/api/webterminal/sftp/{param1}/upload-streaming` | write | json | json | `lucky_index-KQETldSf.js` |
| POST | `/api/webterminal/sftp/{param1}/write` | write | json | json | `lucky_index-KQETldSf.js` |
| GET | `/api/webterminal/shells` | read | multipart | json | `lucky_index-KQETldSf.js` |
| DELETE | `/api/webterminal/splitlayout` | delete | none-or-query | json | `lucky_index-KQETldSf.js` |
| GET | `/api/webterminal/splitlayout` | read | json | json | `lucky_index-KQETldSf.js` |
| PUT | `/api/webterminal/splitlayout` | write | json | json | `lucky_index-KQETldSf.js` |

## wol

| 方法 | 路径 | 副作用 | 请求 | 响应 | 来源 |
|---|---|---|---|---|---|
| GET | `/api/wol/client/state` | read | none-or-query | json | `lucky_useWolI18n-DiHJf4L0.js` |
| DELETE | `/api/wol/device` | delete | json | json | `lucky_useWolI18n-DiHJf4L0.js` |
| POST | `/api/wol/device` | write | json | json | `lucky_useWolI18n-DiHJf4L0.js` |
| PUT | `/api/wol/device` | write | json | json | `lucky_useWolI18n-DiHJf4L0.js` |
| GET | `/api/wol/device/shutdown` | delete | json | json | `lucky_useWolI18n-DiHJf4L0.js` |
| GET | `/api/wol/device/wakeup` | write | json | json | `lucky_useWolI18n-DiHJf4L0.js` |
| PUT | `/api/wol/deviceorderadjustment` | write | json | json | `lucky_useWolI18n-DiHJf4L0.js` |
| GET | `/api/wol/devices` | read | json | json | `lucky_useWolI18n-DiHJf4L0.js` |
| GET | `/api/wol/devices_lite` | read | json | json | `lucky_useWolI18n-DiHJf4L0.js` |
| GET | `/api/wol/lastlogs` | read | json | json | `lucky_useWolI18n-DiHJf4L0.js` |
| GET | `/api/wol/logs` | read | json | json | `lucky_useWolI18n-DiHJf4L0.js` |
| GET | `/api/wol/service/configure` | read | json | json | `lucky_useWolI18n-DiHJf4L0.js` |
| PUT | `/api/wol/service/configure` | write | json | json | `lucky_useWolI18n-DiHJf4L0.js` |
| GET | `/api/wol/service/getipv4interface` | read | json | json | `lucky_useWolI18n-DiHJf4L0.js` |
| POST | `/api/wol/webhooktest` | write | json | json | `lucky_useWolI18n-DiHJf4L0.js` |

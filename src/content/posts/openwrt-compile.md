---
title: OpenWrt编译详细
published: 2022-12-21
description: 记录在 Ubuntu 20.04 LTS 下编译 Lede（OpenWrt）固件的详细步骤，包括更新系统、安装依赖、更新 feeds、配置与编译。
image: ''
tags: [OpenWrt]
category: 技术教程
draft: false
lang: ''
slug: openwrt-compile
---

# Opwnwrt 编译源码来自于 >> [Lede](https://github.com/coolsnowwolf/lede) <<点击访问

### 本教程系统建议 Ubuntu 20-04 LTS，OpenWrt 源码来自 [Lede](https://github.com/coolsnowwolf/lede)

---

#### 不建议在 Linux root 账户下编译，建议手动切换到普通用户

#### 更新系统

```bash
sudo apt-get update && sudo apt-get upgrade
```

#### 安装基础工具

```bash
sudo apt-get install vim git-all -y
```

#### git clone 下 Lede 的源码

```bash
git clone https://github.com/coolsnowwolf/lede
```

并进入对应文件夹。

#### 安装编译所需要的插件

```bash
sudo apt-get install -y ack antlr3 aria2 asciidoc autoconf automake autopoint binutils bison build-essential bzip2 ccache cmake cpio curl device-tree-compiler fastjar flex gawk gettext gcc-multilib g++-multilib git gperf haveged help2man intltool libc6-dev-i386 libelf-dev libglib2.0-dev libgmp3-dev libltdl-dev libmpc-dev libmpfr-dev libncurses5-dev libncursesw5-dev libreadline-dev libssl-dev libtool lrzsz mkisofs msmtp nano ninja-build p7zip p7zip-full patch pkgconf python2.7 python3 python3-pip libpython3-dev qemu-utils rsync scons squashfs-tools subversion swig texinfo uglifyjs upx-ucl unzip vim wget xmlto xxd zlib1g-dev
```

#### 需要插件请使用 vim 编辑 feeds.conf.default

按照格式 `src-git [源码地址]` 添加对应的源码。

#### 更新插件库

```bash
./scripts/feeds update -a && ./scripts/feeds install -a
```

建议多执行几次确保文件下载完整。

#### 进入插件选择

```bash
make menconfig
```

#### 修改默认 ip 地址

请编辑 `package/base-files/files/bin/config_generate`：

```bash
vim package/base-files/files/bin/config_generate
```

或者直接输入：

```bash
sed -i 's/192.168.1.1/需要更改的地址/g' package/base-files/files/bin/config_generate
```

即可更换默认 ip 地址。

#### 下载编译所需要的库

选择完成之后执行：

```bash
make download -j8 V=s
```

下载编译所需要的库，减少编译所需要的时间/错误，建议多执行几次确保文件下载完整。

#### 固件的编译

```bash
make -j1 V=s
```

`j` 后面对应的数字是使用的线程数，第一次建议使用确保成功率。

#### 编译完成的固件位置

在 lede 文件下的 `/bin/targets/x86/64`：

![具体路径位置](/images/fireware.png)

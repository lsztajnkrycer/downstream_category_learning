@echo off

set /p ID="Enter ID: " %=%

powershell -command "(Get-Content experiment_group.html) -replace 'var stim_num = [0-9][0-9]', 'var stim_num = %ID%' | Set-Content experiment_group.html"

start experiment_group.html

REM the above works!





REM doesn't work: powershell -command "(Get-Content experiment_v3.html) -delete 'var subj_num' | Set-Content experiment_v3.html"
REM doesn't work: cscript replace.vbs "experiment_v3.html" "subj_num = 1" "subj_num = %ID%"
REM doesn't work: sed '1d' experiment_v3.html

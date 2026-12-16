# Downstream Category Learning

Luke Sztajnkrycer | lss5@illinois.edu

This is a repository for a registered report draft, titled **Measuring the Downstream Benefit of Collaborative Category Learning on Individual Knowledge.**

I have created this repository as a part of my submission for PSYC 593. It is still a work in progress. However, everything included here so far is self-contained: 

- The `registered_report` folder contains the first clean draft of the manuscript. It also contains a folder housing the three figures used in the article.
- The `experiment` folder contains the categorization experiment used in the study. The experiment is coded in JavaScript and CSS and runs using [JsPsych](https://www.jspsych.org/latest/).
    - To run the experiment, download the folder labeled `downstream_learning_11_11_26`. Unzip it if needed, and then run `launch_experiment_shortcut` and enter any ID.
    - The shortcut is literally an alias for the actual experiment (AFAIK, MacOS does not like batch files). If running the shortcut does not work, instead run `app/templates/experiment_v1.html`.
    - Currently, only the solo (control) version has been uploaded.
- The `analysis` folder contains R code for data analysis. Currently, there is no data, so there is no analysis. However, `analysis/src/DL_power_analysis.qmd` contains annotated code for the simulated power analysis included in the report. 
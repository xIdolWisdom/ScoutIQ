
# ScoutIQ

**Research-driven soccer scouting analytics and player intelligence.**

ScoutIQ is a soccer analytics research platform that combines data engineering, applied statistics, and interactive software to support contextual player evaluation.

The project explores how historical soccer event data can be transformed into meaningful scouting insights through advanced passing metrics, role-adjusted performance evaluation, and statistical validation.

## Explore ScoutIQ

- **Project website:** [ScoutIQ](https://xidolwisdom.github.io/ScoutIQ/)
- **Live Analytics dashboard:** [Launch ScoutIQ Analytics](https://scoutiq-analytics.streamlit.app/)
- **Analytics documentation:** [Application Documentation](analytics/README.md)
- **Research methodology:** [Methodology](analytics/research/methodology.md)
- **Research findings:** [Findings](analytics/research/findings.md)

## Research at a Glance

| Research Metric | Result |
| --- | ---: |
| Historical player-club profiles | 200 |
| Leagues studied | 2 |
| La Liga profiles | 102 |
| Premier League profiles | 98 |
| Independently reconstructed index scores | 200/200 |
| Bootstrap replicates per profile | 10,000 |
| Weight sensitivity scenarios | 8 |
| La Liga analytical reports | 102 |
| Source-value validation checks | 1,836 |
| Source-value mismatches | 0 |

## ScoutIQ Analytics

An interactive Python and Streamlit application built using StatsBomb open event data.

The primary research dataset contains 200 player-club profiles from the 2015/16 Premier League and La Liga seasons.

### Core Features

- **Scouting Overview:** Explore historical dataset coverage and research scope.
- **Player Leaderboards:** Discover players through league selection, positional filtering, and role-adjusted rankings.
- **Individual Player Profiles:** Examine advanced passing metrics, positional stability, and statistical reliability.
- **Longitudinal Analysis:** Investigate changes in Barcelona midfielders' passing performance across four seasons.
- **Research and Methodology:** Explore the scoring framework, statistical assumptions, and analytical limitations.

## Passing Index V2

Passing Index V2 is a composite scoring framework designed to evaluate midfield passing performance within an appropriate positional and competitive context.

The index combines four weighted, role-relative percentile components:

| Metric | Weight |
| --- | ---: |
| Progressive completed passes per 90 | 40% |
| Progressive passing accuracy | 25% |
| Overall passing accuracy | 15% |
| Total passes per 90 | 20% |
| **Total** | **100%** |

Component percentiles are calculated within league-specific positional groups before being combined into a weighted score.

The framework prioritizes effective ball progression while accounting for passing accuracy and involvement.

Scores represent relative passing performance rather than probabilities, predictions, or comprehensive measures of player quality.

## Statistical Reliability

ScoutIQ incorporates match-level bootstrap analysis to estimate uncertainty in observed passing accuracy.

The reliability framework uses 10,000 bootstrap replicates to examine:

- Overall passing accuracy
- Progressive passing accuracy
- Observed match coverage
- Passing sample sizes
- Bootstrap confidence intervals

Resampling at the match level helps preserve the structure of observations within individual matches.

These intervals describe uncertainty in passing accuracy, not uncertainty in Passing Index V2 scores or league rankings.

## Research Validation

The analytical framework underwent computational consistency checks and sensitivity analysis.

### Independent Score Reconstruction

All 200 Passing Index V2 scores and associated league rankings were independently reconstructed from the component metrics and established scoring methodology.

### Sensitivity Analysis

Eight alternative weighting scenarios were evaluated across 102 La Liga player-club profiles to investigate ranking stability under different scoring assumptions.

### Source-Value Validation

A collection of 102 La Liga analytical reports underwent 1,836 source-value validation checks, with zero detected mismatches.

These results establish computational consistency within the evaluated research scope. They do not establish predictive accuracy or external scouting validity.

## Barcelona Longitudinal Study

A separate descriptive research study examines selected Barcelona midfielders across four seasons, from 2014/15 through 2017/18.

The study investigates:

- Passing involvement
- Progressive passing performance
- Passing accuracy
- Positional role changes
- Observed playing time and match coverage

The longitudinal study is maintained separately from the league-relative Passing Index V2 rankings.

## Technology Stack

| Technology | Application |
| --- | --- |
| Python | Data processing and analytical development |
| Pandas | Data transformation and aggregation |
| NumPy | Numerical and statistical computation |
| PyArrow | Parquet data storage |
| Streamlit | Interactive analytics application |
| HTML | Project website structure |
| CSS | Website styling and responsive design |
| JavaScript | Interactive website functionality |
| GitHub Pages | Website deployment |
| StatsBomb Open Data | Historical soccer event data source |

## Repository Structure

```text
ScoutIQ/
├── index.html
├── styles.css
├── script.js
├── README.md
└── analytics/
    ├── app.py
    ├── requirements.txt
    ├── README.md
    ├── .streamlit/
    │   └── config.toml
    ├── data/
    │   ├── players.parquet
    │   └── barcelona.parquet
    └── research/
        ├── methodology.md
        └── findings.md
```

## Project Status

- Historical analytics research MVP: Complete
- Passing Index V2 methodology: Complete
- Statistical reliability analysis: Complete
- Computational validation: Complete
- Weight sensitivity analysis: Complete
- Streamlit analytics application: Deployed
- GitHub Pages project website: Deployed

ScoutIQ is currently an academic research and portfolio project.

## Research Limitations

- Historical event data does not represent current-season player performance.
- Passing Index V2 rankings are descriptive, not predictive.
- League-relative scores are not directly comparable across different league populations.
- Component weights are research design choices rather than parameters optimized through predictive modeling.
- Bootstrap confidence intervals apply to passing accuracy, not composite scores or rankings.
- The Barcelona longitudinal study has incomplete match coverage in some seasons.
- Computational consistency does not establish external scouting validity.

## Future Development

Potential research and development directions include:

- Expanded league and season coverage
- Defensive and attacking performance metrics
- Advanced tactical and positional analysis
- Player similarity and recruitment research
- Machine learning applications
- Integration with appropriately licensed data sources

## Data Attribution

ScoutIQ research uses historical event data provided by [StatsBomb Open Data](https://github.com/statsbomb/open-data).

The underlying data remains subject to StatsBomb's applicable terms and conditions. Commercial use and redistribution permissions are not assumed.

## License

Project license selection is pending.

Third-party data remains subject to its respective licensing terms.

---

**ScoutIQ — Understand the game. Scout smarter.**


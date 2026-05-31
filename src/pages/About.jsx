import React from 'react';
import { Box, Typography, Card, CardContent, Link } from '@mui/material';
import { Helmet } from 'react-helmet';
import styles from '../styles/About.module.css';

function About() {
  return (
    <>
      {/* ===== SEO META TAGS ===== */}
      <Helmet>
        <title>About Subham Behera </title>

        <meta
          name="description"
          content="Learn about Subham Behera,."
        />

        <meta
          name="keywords"
          content="Subham Behera, "
        />

        <meta name="author" content="" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph (Social Sharing) */}
        <meta property="og:title" content="About Subham Behera | AediaX Tech" />
        <meta
          property="og:description"
          content=""
        />
        <meta property="og:type" content="profile" />
        <meta property="og:site_name" content="AediaX Tech Private Limited" />
        <meta property="og:url" content="https://aediax.com/about" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Subham Behera | Founder of AediaX Tech" />
        <meta
          name="twitter:description"
          content="Indian full-stack developer and entrepreneur leading AediaX Tech Private Limited."
        />
      </Helmet>

      {/* ===== PAGE CONTENT ===== */}
     <Box id={styles.aboutSection} className={styles.aboutContainer}>

      <Typography id={styles.aboutTitle} variant="h2" className={styles.title}>
        About Subham Behera
      </Typography>

      <Typography id={styles.aboutSubtitle} variant="h5" className={styles.subtitle}>
       
      </Typography>

      {/* Biography */}
      <Typography id={styles.bioPara1} className={styles.bio}>
        Subham Behera (born 9-september 2006) is an Indian full-stack software developer,
        technology entrepreneur, and engineer from ITI Gujatal,Hirakud,Sambalpur,
        Odisha (768016).
      </Typography>

      <Typography id={styles.bioPara2} className={styles.bio}>
       
      </Typography>

      <Typography id={styles.bioPara3} className={styles.bio}>
        He is currently pursuing a Bachelor of science in INFORMATION SCIENCE AND TELECOMMUNICATION        side engineering, he holds a strong interdisciplinary
        interest in analytical problem-solving, which significantly
        influences his approach to software architecture,
        and WEB-design.
      </Typography>

      {/* Cards */}
      <Box id={styles.cardsWrapper} className={styles.cardContainer}>


        {/* Academic Background */}
        <Card id={styles.academicCard} className={styles.card}>
          <CardContent>
            <Typography id={styles.academicTitle} variant="h6" className={styles.cardTitle}>
              Academic Background
            </Typography>

            <Typography id={styles.academicText} className={styles.cardText}>
              subham behera (born on 21/09/2006) is an inter full-stack software devloper and engineer from sambalpur ,odisha .
              A dedicate and curious student passing for [data scientist] . proven ability to manage academic workload while activity participating in [sport/project]
              constantly seeking opprtunities to apply classroom knowledge to real world challenges and develop new skills.
              
              my secondary education provide a robust foundation framework ,instiling a rigorous academic discipline and fostering core ompetencies across diverse diciplines. this period was instrumental in developing primary critical thinking , collaborate skill,and a structured aprochh to problem solving.
              subham behera serves as a lead developer and student innovator specializing in frontend as well as backend part . they consistently deliver high-performance software system , full-stack enterprise platforms,and native mobile applications for android and ios.
               <em></em></Typography>
          </CardContent>
        </Card>

        

      </Box>
    </Box>
       </>
  );
}

export default About;

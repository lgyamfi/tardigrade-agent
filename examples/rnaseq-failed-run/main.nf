nextflow.enable.dsl = 2

params.reads = "data/*_{1,2}.fastq"
params.genome = "/ref/star_index_grch38"
params.reference = "/ref/grch38.fa"

process TRIM_READS {
    tag "$sample"
    input:
        tuple val(sample), path(reads)
    output:
        tuple val(sample), path("${sample}.trimmed_{1,2}.fastq")
    script:
        """
        fastp -i ${reads[0]} -I ${reads[1]} \
              -o ${sample}.trimmed_1.fastq -O ${sample}.trimmed_2.fastq
        """
}

process ALIGN_STAR {
    tag "$sample"
    input:
        tuple val(sample), path(trimmed)
    output:
        tuple val(sample), path("${sample}.bam")
    script:
        """
        STAR --genomeDir ${params.genome} \
             --readFilesIn ${trimmed[0]} ${trimmed[1]} \
             --runThreadN ${task.cpus} \
             --outSAMtype BAM SortedByCoordinate
        mv Aligned.sortedByCoord.out.bam ${sample}.bam
        """
}

process MARK_DUPLICATES {
    tag "$sample"
    input:
        tuple val(sample), path(bam)
    output:
        tuple val(sample), path("${sample}.markdup.bam")
    script:
        """
        gatk MarkDuplicates -I ${bam} -O ${sample}.markdup.bam -M ${sample}.metrics.txt
        """
}

process CALL_VARIANTS {
    tag "$sample"
    input:
        tuple val(sample), path(bam)
    output:
        path("${sample}.g.vcf.gz")
    script:
        """
        gatk HaplotypeCaller -R ${params.reference} -I ${bam} -O ${sample}.g.vcf.gz -ERC GVCF
        """
}

workflow {
    reads_ch = Channel.fromFilePairs(params.reads)
    trimmed_ch = TRIM_READS(reads_ch)
    aligned_ch = ALIGN_STAR(trimmed_ch)
    markdup_ch = MARK_DUPLICATES(aligned_ch)
    CALL_VARIANTS(markdup_ch)
}

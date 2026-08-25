package scolarite.Models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;

@Entity
public class AffectationStage {
	@Id
	@GeneratedValue(strategy =  GenerationType.IDENTITY)
	int id;
	
	@ManyToOne
	Etudiants etudiant;
	
	String NomSociete,dateDebutStage,DateFinStage;

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public Etudiants getEtudiant() {
		return etudiant;
	}

	public void setEtudiant(Etudiants etudiant) {
		this.etudiant = etudiant;
	}

	public String getNomSociete() {
		return NomSociete;
	}

	public void setNomSociete(String nomSociete) {
		NomSociete = nomSociete;
	}

	public String getDateDebutStage() {
		return dateDebutStage;
	}

	public void setDateDebutStage(String dateDebutStage) {
		this.dateDebutStage = dateDebutStage;
	}

	public String getDateFinStage() {
		return DateFinStage;
	}

	public void setDateFinStage(String dateFinStage) {
		DateFinStage = dateFinStage;
	}
	
	

}

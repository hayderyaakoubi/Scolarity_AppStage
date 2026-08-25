package scolarite.Models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;

@Entity
public class ConventionStage {
	@Id
	@GeneratedValue(strategy =  GenerationType.IDENTITY)
	int id;
	
	@ManyToOne
	Etudiants etudiant;
	
	String NomSociete,Adresse,telephone,RepresentantSociete,mailEncadrant,debutstage,finstage;

	public int getId() {
		return id;
	}

	 
	public String getDebutstage() {
		return debutstage;
	}


	public void setDebutstage(String debutstage) {
		this.debutstage = debutstage;
	}


	public String getFinstage() {
		return finstage;
	}


	public void setFinstage(String finstage) {
		this.finstage = finstage;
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

	public String getAdresse() {
		return Adresse;
	}

	public void setAdresse(String adresse) {
		Adresse = adresse;
	}

	public String getTelephone() {
		return telephone;
	}

	public void setTelephone(String telephone) {
		this.telephone = telephone;
	}

	public String getRepresentantSociete() {
		return RepresentantSociete;
	}

	public void setRepresentantSociete(String representantSociete) {
		RepresentantSociete = representantSociete;
	}

	public String getMailEncadrant() {
		return mailEncadrant;
	}

	public void setMailEncadrant(String mailEncadrant) {
		this.mailEncadrant = mailEncadrant;
	}
	

}
